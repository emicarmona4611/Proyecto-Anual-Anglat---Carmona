import React, { useState, useEffect } from 'react';
import KpiCard from '../components/KpiCard';

export default function Home() {
  const [materials, setMaterials] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isError, setIsError] = useState(false);

  useEffect(() => {
    setIsLoading(true);
    setIsError(false);

    fetch('/materials.json')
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
          <KpiCard label="Proyectos activos" value="2" />
          <KpiCard label="Toneladas procesadas" value="18.5 Tn" />
          <KpiCard label="Clientes activos" value="4" />
          <KpiCard label="Años de experiencia" value="12 años" />
        </div>
      </section>

      <div className="bottom-grid">
        <section className="card panel">
          <h2 className="panel__title">Proyectos recientes</h2>
          <ul className="item-list">
            <li className="item-list__row">
              <span><strong>Estructura Galpón Depósito</strong> — Logística del Valle S.A.</span>
              <span className="badge">En Curso</span>
            </li>
            <li className="item-list__row">
              <span><strong>Portón Corredizo Automatizado</strong> — Martín Gómez</span>
              <span className="badge">En Curso</span>
            </li>
          </ul>
        </section>

        <section className="card panel">
          <h2 className="panel__title">Precios de materiales (API / JSON Externo)</h2>

          {isLoading && <p style={{ color: 'var(--color-text-muted)' }}>Cargando catálogo...</p>}
          {isError && <p style={{ color: 'var(--color-danger-text)' }}>⚠️ Error al conectar con los datos externos.</p>}

          {!isLoading && !isError && (
            <ul className="item-list">
              {materials.map((m) => (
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