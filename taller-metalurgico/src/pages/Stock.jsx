import React, { useState, useEffect } from 'react';
import Modal from '../components/Modal';

const API_URL = import.meta.env.VITE_API_URL;

export default function Stock() {
  const [activeTab, setActiveTab] = useState('catalogo');
  const [searchTerm, setSearchTerm] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);

  const [materials, setMaterials] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState(null);

  const [newMat, setNewMat] = useState({
    nombre: '',
    unidad: '',
    stock: '',
    minimo: '',
    precio: ''
  });

  const formatCurrency = (val) =>
    new Intl.NumberFormat('es-AR', { style: 'currency', currency: 'ARS' }).format(val);

  // 1. Cargar materiales (GET)
  useEffect(() => {
    const cargarMateriales = async () => {
      try {
        setCargando(true);
        const res = await fetch(`${API_URL}/materiales`);
        if (!res.ok) throw new Error('No se pudieron cargar los materiales');
        const data = await res.json();
        setMaterials(data);
        setError(null);
      } catch (err) {
        setError(err.message);
      } finally {
        setCargando(false);
      }
    };

    cargarMateriales();
  }, []);

  const filteredMaterials = materials.filter((item) =>
    item.nombre.toLowerCase().includes(searchTerm.toLowerCase().trim())
  );

  // Abrir modal para crear
  const handleOpenCreate = () => {
    setEditingId(null);
    setNewMat({ nombre: '', unidad: '', stock: '', minimo: '', precio: '' });
    setIsModalOpen(true);
  };

  // Abrir modal para editar con los datos cargados
  const handleEditClick = (item) => {
    setEditingId(item.id);
    setNewMat({
      nombre: item.nombre,
      unidad: item.unidad || item.categoria || '',
      stock: item.stock,
      minimo: item.minimo ?? 5,
      precio: item.precio
    });
    setIsModalOpen(true);
  };

  // 2. Eliminar material (DELETE)
  const handleDelete = async (id) => {
    try {
      const res = await fetch(`${API_URL}/materiales/${id}`, {
        method: 'DELETE',
      });
      if (!res.ok) throw new Error('No se pudo eliminar el material');

      setMaterials((prev) => prev.filter((m) => m.id !== id));
    } catch (err) {
      setError(err.message);
    }
  };

  // 3. Crear (POST) o Editar (PUT) según editingId
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!newMat.nombre || !newMat.unidad) return;

    const payload = {
      nombre: newMat.nombre,
      categoria: newMat.unidad,
      stock: parseFloat(newMat.stock) || 0,
      precio: parseFloat(newMat.precio) || 0,
    };

    try {
      if (editingId) {
        // Editar existente (PUT)
        const res = await fetch(`${API_URL}/materiales/${editingId}`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload),
        });
        const data = await res.json();
        if (!res.ok) throw new Error(data.error || 'Error al actualizar el material');

        setMaterials((prev) =>
          prev.map((m) =>
            m.id === editingId
              ? { ...data, unidad: newMat.unidad, minimo: parseFloat(newMat.minimo) || 0 }
              : m
          )
        );
      } else {
        // Crear nuevo (POST)
        const res = await fetch(`${API_URL}/materiales`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload),
        });
        const data = await res.json();
        if (!res.ok) throw new Error(data.error || 'Error al guardar el material');

        setMaterials((prev) => [
          { ...data, unidad: newMat.unidad, minimo: parseFloat(newMat.minimo) || 0 },
          ...prev,
        ]);
      }

      setIsModalOpen(false);
      setEditingId(null);
      setNewMat({ nombre: '', unidad: '', stock: '', minimo: '', precio: '' });
      setError(null);
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <main className="dashboard-content">
      <nav className="tabs-nav">
        <button
          className={`tab-btn ${activeTab === 'catalogo' ? 'active' : ''}`}
          onClick={() => setActiveTab('catalogo')}
        >
          Catálogo de Materiales
        </button>
        <button
          className={`tab-btn ${activeTab === 'cotizacion' ? 'active' : ''}`}
          onClick={() => setActiveTab('cotizacion')}
        >
          Nueva Cotización
        </button>
      </nav>

      {error && (
        <div style={{ color: '#c62828', background: '#ffebee', padding: '0.75rem', borderRadius: '4px', marginBottom: '1rem' }}>
          {error}
        </div>
      )}

      {activeTab === 'catalogo' && (
        <div className="tab-content active">
          <div className="table-controls">
            <input
              type="text"
              className="search-input"
              placeholder="Buscar material por nombre..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
            <button className="btn btn--primary" onClick={handleOpenCreate}>
              + Agregar Material
            </button>
          </div>

          <div className="table-container">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Material</th>
                  <th>Unidad</th>
                  <th>Stock</th>
                  <th>Mínimo</th>
                  <th>Precio Unitario</th>
                  <th className="text-center">Acciones</th>
                </tr>
              </thead>
              <tbody>
                {cargando ? (
                  <tr>
                    <td colSpan="6" style={{ textAlign: 'center', padding: '1.5rem' }}>
                      Cargando materiales...
                    </td>
                  </tr>
                ) : filteredMaterials.length === 0 ? (
                  <tr>
                    <td colSpan="6" style={{ textAlign: 'center', color: 'var(--color-text-muted)', padding: '1.5rem' }}>
                      No se encontraron materiales.
                    </td>
                  </tr>
                ) : (
                  filteredMaterials.map((item) => (
                    <tr key={item.id} className={item.stock < (item.minimo || 5) ? 'row--warning' : ''}>
                      <td>{item.nombre}</td>
                      <td>{item.unidad || item.categoria}</td>
                      <td>{item.stock}</td>
                      <td>{item.minimo ?? 5}</td>
                      <td>{formatCurrency(item.precio)}</td>
                      <td className="text-center actions-cell">
                        <button
                          className="btn-action btn-edit"
                          onClick={() => handleEditClick(item)}
                          title="Editar"
                        >
                          ✏️
                        </button>
                        <button
                          className="btn-action btn-delete"
                          onClick={() => handleDelete(item.id)}
                          title="Eliminar"
                        >
                          🗑️
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {activeTab === 'cotizacion' && (
        <div className="tab-content active">
          <section className="card form-panel">
            <h2 className="panel__title">Calculadora de Presupuestos</h2>
            <p style={{ color: 'var(--color-text-muted)' }}>Módulo de cotización rápida en desarrollo con componentes React.</p>
          </section>
        </div>
      )}

      {/* Modal reutilizable para alta y edición */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title={editingId ? 'Editar Material' : 'Nuevo Insumo de Stock'}
      >
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label">Nombre del material</label>
            <input
              type="text"
              className="input-form"
              required
              value={newMat.nombre}
              onChange={(e) => setNewMat({ ...newMat, nombre: e.target.value })}
            />
          </div>
          <div className="form-group">
            <label className="form-label">Unidad de medida</label>
            <input
              type="text"
              className="input-form"
              required
              value={newMat.unidad}
              onChange={(e) => setNewMat({ ...newMat, unidad: e.target.value })}
            />
          </div>
          <div className="form-row-2">
            <div className="form-group">
              <label className="form-label">Stock</label>
              <input
                type="number"
                className="input-form"
                value={newMat.stock}
                onChange={(e) => setNewMat({ ...newMat, stock: e.target.value })}
              />
            </div>
            <div className="form-group">
              <label className="form-label">Stock mínimo</label>
              <input
                type="number"
                className="input-form"
                value={newMat.minimo}
                onChange={(e) => setNewMat({ ...newMat, minimo: e.target.value })}
              />
            </div>
          </div>
          <div className="form-group">
            <label className="form-label">Precio Unitario (ARS)</label>
            <input
              type="number"
              className="input-form"
              value={newMat.precio}
              onChange={(e) => setNewMat({ ...newMat, precio: e.target.value })}
            />
          </div>
          <div className="modal-actions">
            <button type="button" className="btn btn--secondary" onClick={() => setIsModalOpen(false)}>
              Cancelar
            </button>
            <button type="submit" className="btn btn--primary">
              {editingId ? 'Guardar Cambios' : 'Guardar Material'}
            </button>
          </div>
        </form>
      </Modal>
    </main>
  );
}