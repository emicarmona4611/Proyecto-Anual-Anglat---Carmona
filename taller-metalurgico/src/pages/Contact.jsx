import React, { useState } from 'react';

export default function Contact({ ownerName, shopName, onUpdateProfile }) {
  const [activeTab, setActiveTab] = useState('perfil');

  const [ownerForm, setOwnerForm] = useState({
    name: ownerName || 'Luis Suárez',
    role: 'dueño',
    city: 'Mendoza, Argentina',
    exp: '12'
  });

  const [shopForm, setShopForm] = useState({
    name: shopName || 'Taller Metalúrgico',
    desc: 'Carpintería metálica, tinglados y estructuras',
    year: '2014',
    area: '350'
  });

  const [savedMessage, setSavedMessage] = useState('');

  const handleSaveOwner = (e) => {
    e.preventDefault();
    localStorage.setItem('taller_perfil_dueno', JSON.stringify(ownerForm));
    if (onUpdateProfile) onUpdateProfile(ownerForm.name, shopForm.name);
    setSavedMessage('¡Datos del dueño guardados correctamente!');
    setTimeout(() => setSavedMessage(''), 3000);
  };

  const handleSaveShop = (e) => {
    e.preventDefault();
    localStorage.setItem('taller_perfil_taller', JSON.stringify(shopForm));
    if (onUpdateProfile) onUpdateProfile(ownerForm.name, shopForm.name);
    setSavedMessage('¡Datos del taller guardados correctamente!');
    setTimeout(() => setSavedMessage(''), 3000);
  };

  return (
    <main className="dashboard-content">
      <nav className="tabs-nav">
        <button
          className={`tab-btn ${activeTab === 'perfil' ? 'active' : ''}`}
          onClick={() => setActiveTab('perfil')}
        >
          Perfil del Taller/Dueño
        </button>
        <button
          className={`tab-btn ${activeTab === 'localizacion' ? 'active' : ''}`}
          onClick={() => setActiveTab('localizacion')}
        >
          Datos de Contacto y Localización
        </button>
        <button
          className={`tab-btn ${activeTab === 'redes' ? 'active' : ''}`}
          onClick={() => setActiveTab('redes')}
        >
          Redes Sociales
        </button>
      </nav>

      {savedMessage && (
        <div className="card" style={{ padding: '0.75rem 1rem', marginBottom: '1rem', borderLeft: '4px solid var(--color-orange)' }}>
          {savedMessage}
        </div>
      )}

      {activeTab === 'perfil' && (
        <div className="contact-grid">
          <section className="card form-panel">
            <h2 className="form-panel__title">DATOS DEL DUEÑO</h2>
            <form onSubmit={handleSaveOwner} className="form-panel__body">
              <div className="form-group">
                <label className="form-label">Nombre completo</label>
                <input
                  type="text"
                  className="input-form"
                  required
                  value={ownerForm.name}
                  onChange={(e) => setOwnerForm({ ...ownerForm, name: e.target.value })}
                />
              </div>
              <div className="form-group">
                <label className="form-label">Ocupación / rol</label>
                <input
                  type="text"
                  className="input-form"
                  required
                  value={ownerForm.role}
                  onChange={(e) => setOwnerForm({ ...ownerForm, role: e.target.value })}
                />
              </div>
              <div className="form-group">
                <label className="form-label">Ciudad</label>
                <input
                  type="text"
                  className="input-form"
                  value={ownerForm.city}
                  onChange={(e) => setOwnerForm({ ...ownerForm, city: e.target.value })}
                />
              </div>
              <div className="form-group">
                <label className="form-label">Años de experiencia</label>
                <input
                  type="number"
                  className="input-form"
                  min="0"
                  value={ownerForm.exp}
                  onChange={(e) => setOwnerForm({ ...ownerForm, exp: e.target.value })}
                />
              </div>
              <button type="submit" className="btn btn--save">Guardar cambios</button>
            </form>
          </section>

          <section className="card form-panel">
            <h2 className="form-panel__title">DATOS DEL TALLER</h2>
            <form onSubmit={handleSaveShop} className="form-panel__body">
              <div className="form-group">
                <label className="form-label">Nombre del taller</label>
                <input
                  type="text"
                  className="input-form"
                  required
                  value={shopForm.name}
                  onChange={(e) => setShopForm({ ...shopForm, name: e.target.value })}
                />
              </div>
              <div className="form-group">
                <label className="form-label">Descripción / especialidad</label>
                <input
                  type="text"
                  className="input-form"
                  value={shopForm.desc}
                  onChange={(e) => setShopForm({ ...shopForm, desc: e.target.value })}
                />
              </div>
              <div className="form-group">
                <label className="form-label">Año de fundación</label>
                <input
                  type="number"
                  className="input-form"
                  value={shopForm.year}
                  onChange={(e) => setShopForm({ ...shopForm, year: e.target.value })}
                />
              </div>
              <div className="form-group">
                <label className="form-label">Superficie del taller (m²)</label>
                <input
                  type="number"
                  className="input-form"
                  value={shopForm.area}
                  onChange={(e) => setShopForm({ ...shopForm, area: e.target.value })}
                />
              </div>
              <button type="submit" className="btn btn--save">Guardar cambios</button>
            </form>
          </section>
        </div>
      )}

      {activeTab === 'localizacion' && (
        <section className="card">
          <h2 className="panel__title">Datos de Contacto y Localización</h2>
          <p style={{ color: 'var(--color-text-muted)', marginBottom: '1rem' }}>
            Configuración de dirección fiscal, teléfono y correo de presupuestos.
          </p>
          <div className="form-group" style={{ maxWidth: '480px' }}>
            <label className="form-label">Dirección física</label>
            <input type="text" className="input-form" placeholder="Ej: Calle Principal 1234, Parque Industrial" />
          </div>
        </section>
      )}

      {activeTab === 'redes' && (
        <section className="card">
          <h2 className="panel__title">Redes Sociales</h2>
          <p style={{ color: 'var(--color-text-muted)', marginBottom: '1rem' }}>
            Enlaces directos para presupuestos por WhatsApp y perfil de Instagram.
          </p>
          <div className="form-group" style={{ maxWidth: '480px' }}>
            <label className="form-label">Número de WhatsApp</label>
            <input type="text" className="input-form" placeholder="Ej: +54 9 261 1234567" />
          </div>
        </section>
      )}
    </main>
  );
}