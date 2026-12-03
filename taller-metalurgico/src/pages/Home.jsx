import React, { useState, useEffect } from 'react';
import KpiCard from '../components/KpiCard';

const API_URL = import.meta.env.VITE_API_URL;

export default function Home() {
  const [materials, setMaterials] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isError, setIsError] = useState(false);

  const [projects] = useState(() => {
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

  useEffect(() => {
    setIsLoading(true);
    setIsError(false);

    fetch(`${API_URL}/materiales`)
      .then((res) => {
        if (!res.ok) throw new Error('Error al cargar datos');
        return res.json();
      })
      .then((data) => {
        setMaterials(data);
        setIsLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setIsError(true);
        setIsLoading(false);
      });
  }, []);

  const proyectosActivos = projects.filter((p) => p.status === 'en-curso');
  const clientesActivos = new Set(
    proyectosActivos.map((p) => p.client.trim().toLowerCase())
  ).size;

  const recentProjects = projects.slice(0, 4);
  const recentMaterials = materials.slice(0, 4);

  const badgeMap = {
    'en-curso': 'En Curso',
    'finalizados': 'Finalizado',
    'presupuestos': 'Presupuesto',
  };

  const formatCurrency = (val) =>
    new Intl.NumberFormat('es-AR', { style: 'currency', currency: 'ARS' }).format(val);

  return (
    <main className="dashboard-content">
      <h1 className="page-title">Inicio</h1>

      <section className="banner-hero">
        <div className="banner-hero__cross"></div>
        <p className="banner-hero__text">Taller Metalúrgico — Fabricación, Estructuras y Herrería</p>
      </section>

      <section className="kpis-section">
        <h2 className="section-subtitle">Indicadores principales</h2>
        <div className="kpis-grid">
          <KpiCard label="Proyectos activos" value={String(proyectosActivos.length)} />
          <KpiCard label="Toneladas procesadas" value="18.5 Tn" />
          <KpiCard label="Clientes activos" value={String(clientesActivos)} />
          <KpiCard label="Años de experiencia" value="12 años" />
        </div>
      </section>

      <div className="bottom-grid">
        <section className="card panel">
          <h2 className="panel__title">Proyectos recientes</h2>
          {recentProjects.length === 0 ? (
            <p style={{ color: 'var(--color-text-muted)', textAlign: 'center', padding: '1rem' }}>
              No hay proyectos registrados.
            </p>
          ) : (
            <ul className="item-list">
              {recentProjects.map((p) => (
                <li key={p.id} className="item-list__row">
                  <span>
                    <strong>{p.name}</strong> — {p.client}
                  </span>
                  <span className="badge">{badgeMap[p.status] || 'Estado'}</span>
                </li>
              ))}
            </ul>
          )}
        </section>

        <section className="card panel">
          <h2 className="panel__title">Precios de materiales</h2>

          {isLoading && <p style={{ color: 'var(--color-text-muted)' }}>Cargando catálogo...</p>}
          {isError && <p style={{ color: 'var(--color-danger-text)' }}>⚠️ Error al conectar con el servidor.</p>}

          {!isLoading && !isError && (
            <ul className="item-list">
              {recentMaterials.map((m) => (
                <li key={m.id} className="item-list__row">
                  <span>{m.nombre}</span>
                  <span className="material-price">{formatCurrency(m.precio)}</span>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>
    </main>
  );
}