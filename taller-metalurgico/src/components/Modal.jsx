import React from 'react';

export default function Modal({ isOpen, onClose, title, children }) {
  if (!isOpen) return null;

  return (
    <div className="modal-overlay is-visible" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className="modal-card">
        <div className="modal-header">
          <h3 className="modal-title">{title}</h3>
          <button className="btn-close" onClick={onClose} aria-label="Cerrar modal">
            ×
          </button>
        </div>
        <div className="modal-form">{children}</div>
      </div>
    </div>
  );
}