import React, { useState } from 'react';

export default function Login({ onLogin }) {
  const [user, setUser] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();

    // Validación simple para demo/taller
    if (user.trim() === 'admin' && password === '1234') {
      setError('');
      onLogin();
    } else {
      setError('Usuario o contraseña incorrectos.');
    }
  };

  return (
    <div
      style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: 'var(--color-bg-app)',
        padding: '1rem',
      }}
    >
      <div className="card" style={{ width: '100%', maxWidth: '380px', padding: '2rem' }}>
        <h1 className="page-title" style={{ textAlign: 'center', marginBottom: '0.5rem' }}>
          Taller Metalúrgico
        </h1>
        <p style={{ textAlign: 'center', color: 'var(--color-text-muted)', fontSize: '0.9rem', marginBottom: '1.5rem' }}>
          Ingresá para administrar el sistema
        </p>

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <div className="form-group">
            <label className="form-label">Usuario</label>
            <input
              type="text"
              className="input-form"
              placeholder="Ej: admin"
              value={user}
              onChange={(e) => setUser(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label className="form-label">Contraseña</label>
            <input
              type="password"
              className="input-form"
              placeholder="••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          {error && (
            <p style={{ color: 'var(--color-danger-text)', fontSize: '0.85rem', textAlign: 'center' }}>
              {error}
            </p>
          )}

          <button type="submit" className="btn btn--action btn--full" style={{ marginTop: '0.5rem' }}>
            Iniciar sesión
          </button>
        </form>

        <p style={{ textAlign: 'center', color: 'var(--color-text-muted)', fontSize: '0.75rem', marginTop: '1.25rem' }}>
          Acceso demo: <strong>admin</strong> / <strong>1234</strong>
        </p>
      </div>
    </div>
  );
}