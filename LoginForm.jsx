import { useState } from 'react';

export default function LoginForm({ onLogin }) {
  const [email, setEmail] = useState('supervisor@hacettepe.edu.tr');
  const [password, setPassword] = useState('123456');
  const [error, setError] = useState('');

  async function handleSubmit(event) {
    event.preventDefault();
    try {
      setError('');
      await onLogin({ email, password });
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <div className="login-wrapper">
      <form className="card login-card" onSubmit={handleSubmit}>
        <h1>Afet Sonrası İzleme Sistemi</h1>
        <p>Web CBS proje demosu - giriş yap</p>
        <label>E-posta</label>
        <input value={email} onChange={(e) => setEmail(e.target.value)} />
        <label>Şifre</label>
        <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} />
        {error && <div className="error">{error}</div>}
        <button type="submit">Giriş Yap</button>
      </form>
    </div>
  );
}
