import { useEffect, useMemo, useState } from 'react';
import LoginForm from './components/LoginForm.jsx';
import Sidebar from './components/Sidebar.jsx';
import MapView from './components/MapView.jsx';
import { api } from './api.js';
import { enqueueOfflineItem, getOfflineItems, syncPendingItems } from './offlineQueue.js';

export default function App() {
  const [user, setUser] = useState(() => JSON.parse(localStorage.getItem('user') || 'null'));
  const [events, setEvents] = useState([]);
  const [selectedEventId, setSelectedEventId] = useState(1);
  const [incidents, setIncidents] = useState([]);
  const [users, setUsers] = useState([]);
  const [observations, setObservations] = useState({ points: [], lines: [], polygons: [] });
  const [message, setMessage] = useState('');
  const [offlineCount, setOfflineCount] = useState(getOfflineItems().length);

  async function loadInitialData(eventId = selectedEventId) {
    const [allEvents, allUsers, allIncidents, allObservations] = await Promise.all([
      api.getEvents(),
      api.getUsers(),
      api.getIncidents(eventId),
      api.getObservations(eventId)
    ]);
    setEvents(allEvents);
    setUsers(allUsers);
    setIncidents(allIncidents);
    setObservations(allObservations);
  }

  useEffect(() => {
    if (user) {
      loadInitialData(selectedEventId).catch((err) => setMessage(err.message));
    }
  }, [user, selectedEventId]);

  async function handleLogin(credentials) {
    const result = await api.login(credentials);
    localStorage.setItem('token', result.token);
    localStorage.setItem('user', JSON.stringify(result.user));
    setUser(result.user);
  }

  async function handleCreateIncident(payload) {
    try {
      await api.createIncident({ ...payload, disasterEventId: selectedEventId });
      setMessage('Olay türü eklendi.');
      setIncidents(await api.getIncidents(selectedEventId));
    } catch (err) {
      setMessage(err.message);
    }
  }

  async function handleCreateUser(payload) {
    try {
      await api.createUser(payload);
      setMessage('Kullanıcı eklendi.');
      setUsers(await api.getUsers());
    } catch (err) {
      setMessage(err.message);
    }
  }

  async function createWithOfflineFallback(type, payload, requestFn) {
    try {
      if (!navigator.onLine) throw new Error('offline');
      await requestFn(payload);
      setMessage('Kayıt başarılı.');
      setObservations(await api.getObservations(selectedEventId));
    } catch (_err) {
      enqueueOfflineItem({ type, payload });
      setOfflineCount(getOfflineItems().length);
      setMessage('Bağlantı yok. Veri offline kuyruğa alındı.');
    }
  }

  async function handleSync() {
    try {
      const result = await syncPendingItems(api);
      setOfflineCount(getOfflineItems().length);
      await setObservations(await api.getObservations(selectedEventId));
      setMessage(`${result.synced} kayıt senkronize edildi.`);
    } catch (err) {
      setMessage(err.message);
    }
  }

  const selectedEvent = useMemo(
    () => events.find((item) => item.id === selectedEventId) || { center_lat: 39.9334, center_lng: 32.8597 },
    [events, selectedEventId]
  );

  if (!user) return <LoginForm onLogin={handleLogin} />;

  return (
    <div className="app-shell">
      <Sidebar
        user={user}
        events={events}
        selectedEventId={selectedEventId}
        onSelectEvent={setSelectedEventId}
        incidents={incidents}
        onCreateIncident={handleCreateIncident}
        onCreateUser={handleCreateUser}
        users={users}
        onSync={handleSync}
        offlineCount={offlineCount}
      />
      <main className="content">
        <div className="topbar card compact">
          <div>
            <h1>{selectedEvent.name || 'Afet Olayı'}</h1>
            <p>{selectedEvent.event_type || 'Deprem'} - Web CBS saha izleme</p>
          </div>
          <button onClick={() => {
            localStorage.removeItem('token');
            localStorage.removeItem('user');
            setUser(null);
          }}>
            Çıkış
          </button>
        </div>

        {message && <div className="message">{message}</div>}

        <MapView
          center={[selectedEvent.center_lat || 39.9334, selectedEvent.center_lng || 32.8597]}
          incidents={incidents}
          observations={observations}
          onCreatePoint={(payload) => createWithOfflineFallback('point', { ...payload, disasterEventId: selectedEventId }, api.createPoint)}
          onCreateLine={(payload) => createWithOfflineFallback('line', { ...payload, disasterEventId: selectedEventId }, api.createLine)}
          onCreatePolygon={(payload) => createWithOfflineFallback('polygon', { ...payload, disasterEventId: selectedEventId }, api.createPolygon)}
        />
      </main>
    </div>
  );
}
