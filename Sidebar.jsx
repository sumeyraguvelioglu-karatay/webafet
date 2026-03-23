import { useState } from 'react';

export default function Sidebar({ user, events, selectedEventId, onSelectEvent, incidents, onCreateIncident, onCreateUser, users, onSync, offlineCount }) {
  const [incidentTitle, setIncidentTitle] = useState('Acil Sağlık Noktası');
  const [incidentCategory, setIncidentCategory] = useState('beneficial');
  const [incidentDescription, setIncidentDescription] = useState('Yeni olay türü');

  const [newUser, setNewUser] = useState({
    fullName: 'Yeni Uzman',
    email: 'yeniuzman@example.com',
    password: '123456',
    role: 'expert',
    institution: 'example.com'
  });

  return (
    <aside className="sidebar">
      <div className="card compact">
        <h2>Oturum</h2>
        <p><strong>{user.fullName}</strong></p>
        <p>{user.role}</p>
      </div>

      <div className="card compact">
        <h2>Afet Olayı</h2>
        <select value={selectedEventId || ''} onChange={(e) => onSelectEvent(Number(e.target.value))}>
          {events.map((event) => (
            <option key={event.id} value={event.id}>{event.name}</option>
          ))}
        </select>
      </div>

      <div className="card compact">
        <h2>Offline Senkronizasyon</h2>
        <p>Bekleyen kayıt: {offlineCount}</p>
        <button onClick={onSync}>Bekleyen Verileri Gönder</button>
      </div>

      <div className="card compact">
        <h2>Olay Türleri</h2>
        <ul className="mini-list">
          {incidents.map((item) => (
            <li key={item.id}>{item.title} - {item.category}</li>
          ))}
        </ul>

        {user.role === 'supervisor' && (
          <>
            <input value={incidentTitle} onChange={(e) => setIncidentTitle(e.target.value)} placeholder="Başlık" />
            <select value={incidentCategory} onChange={(e) => setIncidentCategory(e.target.value)}>
              <option value="beneficial">beneficial</option>
              <option value="harmful">harmful</option>
            </select>
            <textarea value={incidentDescription} onChange={(e) => setIncidentDescription(e.target.value)} rows="3" />
            <button onClick={() => onCreateIncident({ title: incidentTitle, category: incidentCategory, description: incidentDescription })}>
              Olay Türü Ekle
            </button>
          </>
        )}
      </div>

      {user.role === 'supervisor' && (
        <div className="card compact">
          <h2>Kullanıcı Ekle</h2>
          <input value={newUser.fullName} onChange={(e) => setNewUser({ ...newUser, fullName: e.target.value })} placeholder="Ad Soyad" />
          <input value={newUser.email} onChange={(e) => setNewUser({ ...newUser, email: e.target.value })} placeholder="E-posta" />
          <input value={newUser.password} onChange={(e) => setNewUser({ ...newUser, password: e.target.value })} placeholder="Şifre" />
          <select value={newUser.role} onChange={(e) => setNewUser({ ...newUser, role: e.target.value })}>
            <option value="expert">expert</option>
            <option value="supervisor">supervisor</option>
          </select>
          <input value={newUser.institution} onChange={(e) => setNewUser({ ...newUser, institution: e.target.value })} placeholder="Kurum" />
          <button onClick={() => onCreateUser(newUser)}>Kullanıcı Ekle</button>
        </div>
      )}

      <div className="card compact">
        <h2>Sistem Kullanıcıları</h2>
        <ul className="mini-list">
          {users.map((u) => (
            <li key={u.id}>{u.full_name || u.fullName} - {u.role}</li>
          ))}
        </ul>
      </div>
    </aside>
  );
}
