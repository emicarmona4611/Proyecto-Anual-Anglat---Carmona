import React, { useState, useMemo } from 'react';

export default function QuoteCalculator({ materials = [] }) {
  const [projectName, setProjectName] = useState('');
  const [clientName, setClientName] = useState('');
  const [selectedMaterialId, setSelectedMaterialId] = useState('');
  const [qty, setQty] = useState(1);
  const [quoteItems, setQuoteItems] = useState([]);

  const [hours, setHours] = useState(8);
  const [hourRate, setHourRate] = useState(9500);
  const [wasteMargin, setWasteMargin] = useState(10);
  const [profitMargin, setProfitMargin] = useState(30);

  const formatARS = (val) =>
    new Intl.NumberFormat('es-AR', {
      style: 'currency',
      currency: 'ARS',
      minimumFractionDigits: 2,
    }).format(val);

  // Selecciona automáticamente el primer material si no hay uno elegido
  const activeMaterialId = selectedMaterialId || (materials[0]?.id ?? '');

  const handleAddItem = () => {
    const material = materials.find((m) => String(m.id) === String(activeMaterialId));
    if (!material) return;

    const quantity = parseFloat(qty) || 1;
    setQuoteItems((prev) => [
      ...prev,
      {
        id: Date.now(),
        nombre: material.nombre,
        price: parseFloat(material.precio) || 0,
        qty: quantity,
      },
    ]);
    setQty(1);
  };

  const handleRemoveItem = (indexToRemove) => {
    setQuoteItems((prev) => prev.filter((_, idx) => idx !== indexToRemove));
  };

  const handleReset = () => {
    setProjectName('');
    setClientName('');
    setQuoteItems([]);
  };

  // Cálculos automáticos en tiempo real
  const totals = useMemo(() => {
    const matBase = quoteItems.reduce((acc, item) => acc + item.qty * item.price, 0);
    const wasteVal = matBase * ((parseFloat(wasteMargin) || 0) / 100);
    const matTotal = matBase + wasteVal;
    const laborVal = (parseFloat(hours) || 0) * (parseFloat(hourRate) || 0);
    const costSubtotal = matTotal + laborVal;
    const profitVal = costSubtotal * ((parseFloat(profitMargin) || 0) / 100);
    const grandTotal = costSubtotal + profitVal;

    return { matBase, wasteVal, matTotal, laborVal, profitVal, grandTotal };
  }, [quoteItems, wasteMargin, profitMargin, hours, hourRate]);

  const handleSaveAsProject = () => {
    if (!projectName.trim() || !clientName.trim()) {
      alert('Por favor completa el nombre de la obra y del cliente antes de guardar.');
      return;
    }
    if (quoteItems.length === 0) {
      alert('Agrega al menos un material al despiece para armar el presupuesto.');
      return;
    }

    const STORAGE_KEY = 'taller_proyectos';
    const raw = localStorage.getItem(STORAGE_KEY);
    const projects = raw ? JSON.parse(raw) : [];

    const newProject = {
      id: Date.now().toString(),
      name: projectName.trim(),
      client: clientName.trim(),
      status: 'presupuestos',
      progress: 0,
      start: 'A definir',
      end: 'A definir',
      budget: Math.round(totals.grandTotal),
    };

    localStorage.setItem(STORAGE_KEY, JSON.stringify([newProject, ...projects]));
    alert(`¡Presupuesto guardado con éxito! Se añadió "${projectName}" a Proyectos.`);
    handleReset();
  };

  return (
    <div className="quote-calculator-grid">
      {/* Columna izquierda: Armado del presupuesto */}
      <section className="card form-panel">
        <h2 className="panel__title">Calculadora de Presupuesto / Despiece</h2>

        <div className="form-row-2">
          <div className="form-group">
            <label className="form-label" htmlFor="quote-project-name">
              Nombre de la obra / estructura
            </label>
            <input
              type="text"
              id="quote-project-name"
              className="input-form"
              placeholder="Ej: Reja estilo colonial 3x2m"
              value={projectName}
              onChange={(e) => setProjectName(e.target.value)}
            />
          </div>
          <div className="form-group">
            <label className="form-label" htmlFor="quote-client-name">
              Cliente
            </label>
            <input
              type="text"
              id="quote-client-name"
              className="input-form"
              placeholder="Ej: Juan Pérez"
              value={clientName}
              onChange={(e) => setClientName(e.target.value)}
            />
          </div>
        </div>

        <div className="quote-materials-section">
          <h3 className="section-subtitle">Materiales necesarios</h3>
          <div className="quote-add-bar">
            <div className="form-group" style={{ flex: 2 }}>
              <label className="form-label">Seleccionar del catálogo</label>
              <select
                className="input-form"
                style={{ cursor: 'pointer' }}
                value={activeMaterialId}
                onChange={(e) => setSelectedMaterialId(e.target.value)}
              >
                {materials.map((m) => (
                  <option key={m.id} value={m.id}>
                    {m.nombre} ({formatARS(m.precio)})
                  </option>
                ))}
              </select>
            </div>
            <div className="form-group" style={{ flex: 1 }}>
              <label className="form-label">Cantidad (unidades/barras)</label>
              <input
                type="number"
                className="input-form"
                min="0.1"
                step="any"
                value={qty}
                onChange={(e) => setQty(e.target.value)}
              />
            </div>
            <button
              type="button"
              className="btn btn--secondary"
              style={{ alignSelf: 'flex-end', height: '40px' }}
              onClick={handleAddItem}
            >
              + Agregar
            </button>
          </div>

          <div className="table-container" style={{ marginTop: '1rem' }}>
            <table className="data-table">
              <thead>
                <tr>
                  <th>Material</th>
                  <th>Cant.</th>
                  <th>P. Unitario</th>
                  <th>Subtotal</th>
                  <th className="text-center">Quitar</th>
                </tr>
              </thead>
              <tbody>
                {quoteItems.length === 0 ? (
                  <tr>
                    <td colSpan="5" style={{ textAlign: 'center', color: 'var(--color-text-muted)', padding: '1rem' }}>
                      No hay materiales en el despiece.
                    </td>
                  </tr>
                ) : (
                  quoteItems.map((item, index) => (
                    <tr key={item.id}>
                      <td>{item.nombre}</td>
                      <td>{item.qty}</td>
                      <td>{formatARS(item.price)}</td>
                      <td>{formatARS(item.qty * item.price)}</td>
                      <td className="text-center">
                        <button
                          type="button"
                          className="btn-action"
                          title="Quitar"
                          onClick={() => handleRemoveItem(index)}
                        >
                          ❌
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>

        <div className="form-row-2" style={{ marginTop: '0.5rem' }}>
          <div className="form-group">
            <label className="form-label" htmlFor="quote-hours">
              Horas de trabajo (corte/soldadura/armado)
            </label>
            <input
              type="number"
              id="quote-hours"
              className="input-form"
              min="0"
              step="any"
              value={hours}
              onChange={(e) => setHours(e.target.value)}
            />
          </div>
          <div className="form-group">
            <label className="form-label" htmlFor="quote-hour-rate">
              Valor hora de mano de obra (ARS)
            </label>
            <input
              type="number"
              id="quote-hour-rate"
              className="input-form"
              min="0"
              step="any"
              value={hourRate}
              onChange={(e) => setHourRate(e.target.value)}
            />
          </div>
        </div>

        <div className="form-row-2">
          <div className="form-group">
            <label className="form-label" htmlFor="quote-waste-margin">
              Margen por desperdicio / scrap (%)
            </label>
            <input
              type="number"
              id="quote-waste-margin"
              className="input-form"
              min="0"
              max="100"
              value={wasteMargin}
              onChange={(e) => setWasteMargin(e.target.value)}
            />
          </div>
          <div className="form-group">
            <label className="form-label" htmlFor="quote-profit-margin">
              Margen de ganancia / taller (%)
            </label>
            <input
              type="number"
              id="quote-profit-margin"
              className="input-form"
              min="0"
              max="500"
              value={profitMargin}
              onChange={(e) => setProfitMargin(e.target.value)}
            />
          </div>
        </div>
      </section>

      {/* Columna derecha: Resumen de Costos y Total */}
      <section className="card quote-summary-panel">
        <h2 className="panel__title">Resumen de Costos</h2>

        <div className="summary-breakdown">
          <div className="summary-row">
            <span>Costo materiales base:</span>
            <strong>{formatARS(totals.matBase)}</strong>
          </div>
          <div className="summary-row">
            <span>Desperdicio estimado:</span>
            <strong>{formatARS(totals.wasteVal)}</strong>
          </div>
          <div className="summary-row">
            <span>Total costo de materiales:</span>
            <strong>{formatARS(totals.matTotal)}</strong>
          </div>
          <div className="summary-row">
            <span>Costo mano de obra:</span>
            <strong>{formatARS(totals.laborVal)}</strong>
          </div>
          <div className="summary-row">
            <span>Margen de ganancia:</span>
            <strong>{formatARS(totals.profitVal)}</strong>
          </div>

          <hr style={{ border: 'none', borderTop: '1px solid var(--color-border)', margin: '0.5rem 0' }} />

          <div className="summary-row summary-total">
            <span>PRESUPUESTO TOTAL:</span>
            <span className="total-highlight">{formatARS(totals.grandTotal)}</span>
          </div>
        </div>

        <div className="quote-actions" style={{ marginTop: '1.5rem', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
          <button type="button" className="btn btn--save btn--full" onClick={handleSaveAsProject}>
            Guardar como Presupuesto de Proyecto
          </button>
          <button type="button" className="btn btn--secondary btn--full" onClick={handleReset}>
            Limpiar calculadora
          </button>
        </div>
      </section>
    </div>
  );
}