import React from 'react';

export default function KpiCard({ label, value }) {
  return (
    <article className="card kpi-card">
      <span className="kpi-card__label">{label}</span>
      <div className="value-placeholder">{value}</div>
    </article>
  );
}