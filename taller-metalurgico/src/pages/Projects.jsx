import React, { useState } from 'react';

export default function Projects() {
  const [filter, setFilter] = useState('en-curso');

  const [projects, setProjects] = useState(() => {
    const defaultProjects = [
      { id: 'p1', name: 'Estructura Galpón Depósito', client: 'Logística del Valle S.A.', status: 'en-curso', progress: 65, start: '01/08/26', end: '30/09/26', budget: 3450000 },
      { id: 'p2', name: 'Portón Corredizo Automatizado', client: 'Martín Gómez', status: 'en-curso', progress: 40, start: '10/08/26', end: '25/08/26', budget: 780000 },
      { id: 'p3', name: 'Lote 350 Bicleteros Urbanos', client: 'Municipio / Obra Pública', status: 'finalizados', progress: 100, start: '15/06/26', end: '30/07/26', budget: 5120000 },
      { id: 'p4', name: 'Escalera Caracol Perfil U', client: 'Estudio Arq. Romero', status: 'presupuestos', progress: 0, start: 'A definir', end: 'A definir', budget: 1250000 }
    ];

    const saved = localStorage.getItem('taller_proyectos');
    if (!saved) return defaultProjects;

    const parsed = JSON.parse(saved);
    return parsed.length > 0 ? parsed : defaultProjects;
  });

  const filteredProjects = projects.filter((p) => p.status === filter);

  const formatBudget = (val) =>
    new Intl.NumberFormat('es-AR', { style: 'currency', currency: 'ARS', minimumFractionDigits: 0 }).format(val);

  const handleDeleteProject = (id) => {
    const updatedProjects = projects.filter((p) => p.id !== id);
    setProjects(updatedProjects);
    localStorage.setItem('taller_proyectos', JSON.stringify(updatedProjects));
  };

  return (
    <main className="dashboard-content">
      <nav className="tabs-nav project-tabs">
        <button className={`tab-btn ${filter === 'en-curso' ? 'active' : ''}`} onClick={() => setFilter('en-curso')}>
          En Curso
        </button>
        <button className={`tab-btn ${filter === 'finalizados' ? 'active' : ''}`} onClick={() => setFilter('finalizados')}>
          Finalizados
        </button>
        <button className={`tab-btn ${filter === 'presupuestos' ? 'active' : ''}`} onClick={() => setFilter('presupuestos')}>
          Presupuestos
        </button>
      </nav>

      <div className="projects-grid">
        {filteredProjects.length === 0 ? (
          <p style={{ gridColumn: '1 / -1', textAlign: 'center', color: 'var(--color-text-muted)', padding: '2rem 0' }}>
            No hay proyectos para este estado.
          </p>
        ) : (
          filteredProjects.map((p) => (
            <article key={p.id} className="card project-card">
              <div className="project-card__header">
                <div className="project-title-text">{p.name}</div>
                <span className="badge">{filter.toUpperCase()}</span>
              </div>
              <div className="project-client-text">{p.client}</div>
              <div className="project-stats-grid">
                <div className="stat-box">
                  <span className="stat-box__label">Inicio</span>
                  <div className="value-placeholder">{p.start}</div>
                </div>
                <div className="stat-box">
                  <span className="stat-box__label">Entrega est.</span>
                  <div className="value-placeholder">{p.end}</div>
                </div>
                <div className="stat-box">
                  <span className="stat-box__label">Presupuesto</span>
                  <div className="value-placeholder">{formatBudget(p.budget)}</div>
                </div>
              </div>
              <div className="project-progress">
                <div className="project-progress__labels">
                  <span>Avance</span>
                  <span className="progress-percent">{p.progress}%</span>
                </div>
                <div className="progress-bar">
                  <div className="progress-bar__fill" style={{ width: `${p.progress}%` }}></div>
                </div>
              </div>

              {p.status === 'presupuestos' && (
                <div style={{ marginTop: '1rem', display: 'flex', justifyContent: 'flex-end' }}>
                  <button
                    type="button"
                    className="btn btn--text-danger"
                    onClick={() => handleDeleteProject(p.id)}
                  >
                    🗑️ Eliminar presupuesto
                  </button>
                </div>
              )}
            </article>
          ))
        )}
      </div>
    </main>
  );
}