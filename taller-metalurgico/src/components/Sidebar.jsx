import React from 'react';

export default function Sidebar({ currentScreen, setScreen, ownerName, shopName, onLogout }) {
  const navItems = [
    { id: 'home', label: 'Inicio' },
    { id: 'stock', label: 'Cotizador y Stock' },
    { id: 'projects', label: 'Proyectos' },
    { id: 'calendar', label: 'Calendario' },
    { id: 'contact', label: 'Contacto' },
  ];

  return (
    <aside className="sidebar">
      <div className="sidebar__brand">
        <span className="placeholder-box">{shopName || 'Taller Metalúrgico'}</span>
      </div>

      <nav className="sidebar__nav">
        <ul>
          {navItems.map((item) => (
            <li key={item.id}>
              <button
                className={`nav-item ${currentScreen === item.id ? 'active' : ''}`}
                onClick={() => setScreen(item.id)}
                style={{ width: '100%', textAlign: 'left', border: 'none', cursor: 'pointer' }}
              >
                {item.label}
              </button>
            </li>
          ))}
        </ul>
      </nav>

     <div className="sidebar__footer">
        <div className="placeholder-box user-badge">
          {ownerName ? `${ownerName} — dueño` : 'Luis Suárez — dueño'}
        </div>
        <button className="btn btn--text-danger" onClick={onLogout}>
          Cerrar sesión
        </button>
      </div>
    </aside>
  );
}