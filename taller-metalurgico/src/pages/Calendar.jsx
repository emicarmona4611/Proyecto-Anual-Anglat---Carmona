import React, { useState } from 'react';
import Modal from '../components/Modal';

export default function Calendar() {
  const [currentDate, setCurrentDate] = useState(new Date(2026, 7, 1)); // Agosto 2026
  const [activeCategory, setActiveCategory] = useState('entregas');
  const [isModalOpen, setIsModalOpen] = useState(false);

  const [events, setEvents] = useState([
    { id: 'e1', date: '2026-08-05', desc: 'Entrega de rejas de seguridad', related: 'Cliente: Gómez', cat: 'entregas' },
    { id: 'e2', date: '2026-08-12', desc: 'Entrega de portón levadizo', related: 'Obra San Martín', cat: 'entregas' },
    { id: 'e3', date: '2026-08-18', desc: 'Instalación baranda inox', related: 'Estudio Arq. Romero', cat: 'entregas' },
    { id: 'e4', date: '2026-08-23', desc: 'Llegada perfilería estructural', related: 'Proveedor: Aceros Cuyanos', cat: 'materiales' },
    { id: 'e5', date: '2026-08-28', desc: 'Montaje de tinglado taller', related: 'Cliente: Transporte López', cat: 'montajes' }
  ]);

  const [newEvent, setNewEvent] = useState({
    date: '',
    desc: '',
    related: '',
    cat: 'entregas'
  });

  const monthNames = [
    'Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio',
    'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre'
  ];

  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();
  const firstDayIndex = new Date(year, month, 1).getDay();
  const startingDay = firstDayIndex === 0 ? 6 : firstDayIndex - 1;
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  const handlePrevMonth = () => setCurrentDate(new Date(year, month - 1, 1));
  const handleNextMonth = () => setCurrentDate(new Date(year, month + 1, 1));

  const handleAddEvent = (e) => {
    e.preventDefault();
    if (!newEvent.date || !newEvent.desc.trim()) return;

    setEvents([
      ...events,
      {
        id: Date.now().toString(),
        date: newEvent.date,
        desc: newEvent.desc.trim(),
        related: newEvent.related.trim() || 'Sin especificar',
        cat: newEvent.cat
      }
    ]);

    setIsModalOpen(false);
    setNewEvent({ date: '', desc: '', related: '', cat: activeCategory });
  };

  const filteredEvents = events.filter((ev) => ev.cat === activeCategory);

  const formatDateLabel = (dateStr) => {
    const [y, m, d] = dateStr.split('-');
    return `${d}/${m}/${y}`;
  };

  // Armar celdas vacías iniciales + días del mes
  const emptyCells = Array.from({ length: startingDay }, (_, i) => (
    <div key={`empty-${i}`} className="calendar-cell is-empty"></div>
  ));

  const dayCells = Array.from({ length: daysInMonth }, (_, i) => {
    const day = i + 1;
    const mStr = String(month + 1).padStart(2, '0');
    const dStr = String(day).padStart(2, '0');
    const dateStr = `${year}-${mStr}-${dStr}`;
    const dayEvents = filteredEvents.filter((ev) => ev.date === dateStr);

    return (
      <div key={dateStr} className="calendar-cell">
        <span className="day-number">{day}</span>
        {dayEvents.map((ev) => (
          <div key={ev.id} className="cal-event-pill" title={`${ev.desc} (${ev.related})`}>
            {ev.desc}
          </div>
        ))}
      </div>
    );
  });

  return (
    <main className="dashboard-content">
      <div className="table-controls">
        <nav className="tabs-nav cal-tabs">
          <button
            className={`tab-btn ${activeCategory === 'entregas' ? 'active' : ''}`}
            onClick={() => setActiveCategory('entregas')}
          >
            Entregas
          </button>
          <button
            className={`tab-btn ${activeCategory === 'materiales' ? 'active' : ''}`}
            onClick={() => setActiveCategory('materiales')}
          >
            Materiales
          </button>
          <button
            className={`tab-btn ${activeCategory === 'montajes' ? 'active' : ''}`}
            onClick={() => setActiveCategory('montajes')}
          >
            Montajes
          </button>
        </nav>

        <button className="btn btn--primary" onClick={() => setIsModalOpen(true)}>
          + Nuevo Evento
        </button>
      </div>

      <div className="calendar-layout">
        <section className="card calendar-panel">
          <div className="calendar-header">
            <button className="btn btn--secondary" onClick={handlePrevMonth}>←</button>
            <h2 className="panel__title" style={{ margin: 0 }}>
              {monthNames[month]} {year}
            </h2>
            <button className="btn btn--secondary" onClick={handleNextMonth}>→</button>
          </div>

          <div className="calendar-weekdays">
            <span>Lun</span><span>Mar</span><span>Mié</span><span>Jue</span><span>Vie</span><span>Sáb</span><span>Dom</span>
          </div>

          <div className="calendar-grid">
            {emptyCells}
            {dayCells}
          </div>
        </section>

        <aside className="card events-panel">
          <h2 className="panel__title">EVENTOS — {activeCategory.toUpperCase()}</h2>
          <div className="events-list">
            {filteredEvents.length === 0 ? (
              <p style={{ color: 'var(--color-text-muted)', fontSize: '0.85rem', textAlign: 'center', padding: '1rem 0' }}>
                No hay eventos en esta categoría.
              </p>
            ) : (
              filteredEvents.map((ev) => (
                <article key={ev.id} className="event-item">
                  <div className="event-item__row">{formatDateLabel(ev.date)}</div>
                  <div className="event-item__row">{ev.desc}</div>
                  <div className="event-item__row event-item__row--muted">{ev.related}</div>
                </article>
              ))
            )}
          </div>
        </aside>
      </div>

      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Agendar Nuevo Evento">
        <form onSubmit={handleAddEvent}>
          <div className="form-group">
            <label className="form-label">Fecha</label>
            <input
              type="date"
              className="input-form"
              required
              value={newEvent.date}
              onChange={(e) => setNewEvent({ ...newEvent, date: e.target.value })}
            />
          </div>
          <div className="form-group">
            <label className="form-label">Descripción</label>
            <input
              type="text"
              className="input-form"
              placeholder="Ej: Entrega de portón"
              required
              value={newEvent.desc}
              onChange={(e) => setNewEvent({ ...newEvent, desc: e.target.value })}
            />
          </div>
          <div className="form-group">
            <label className="form-label">Cliente / Proveedor</label>
            <input
              type="text"
              className="input-form"
              placeholder="Ej: Martín Gómez"
              value={newEvent.related}
              onChange={(e) => setNewEvent({ ...newEvent, related: e.target.value })}
            />
          </div>
          <div className="form-group">
            <label className="form-label">Categoría</label>
            <select
              className="input-form"
              value={newEvent.cat}
              onChange={(e) => setNewEvent({ ...newEvent, cat: e.target.value })}
            >
              <option value="entregas">Entregas</option>
              <option value="materiales">Materiales</option>
              <option value="montajes">Montajes</option>
            </select>
          </div>
          <div className="modal-actions">
            <button type="button" className="btn btn--secondary" onClick={() => setIsModalOpen(false)}>
              Cancelar
            </button>
            <button type="submit" className="btn btn--primary">
              Guardar Evento
            </button>
          </div>
        </form>
      </Modal>
    </main>
  );
}