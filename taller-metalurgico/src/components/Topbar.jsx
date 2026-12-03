import React from 'react';

export default function Topbar({ title }) {
  return (
    <header className="topbar">
      <span className="topbar__breadcrumb">{title}</span>
      <button className="btn btn--outline">búsqueda global / notificaciones</button>
    </header>
  );
}