import React, { useEffect } from 'react';
import { FiX } from 'react-icons/fi';

export default function Modal({ open, onClose, title, children }) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div className="modal-overlay" role="dialog" aria-modal="true" aria-label={title} onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <button className="modal__close" aria-label="დახურვა" onClick={onClose}>
          <FiX />
        </button>
        {title && <h3 className="modal__title">{title}</h3>}
        {children}
      </div>
      <style>{`
        .modal-overlay {
          position: fixed; inset: 0; z-index: 100;
          background: rgba(20, 16, 15, 0.55);
          display: flex; align-items: center; justify-content: center;
          padding: var(--gutter);
        }
        .modal {
          position: relative;
          background: var(--c-ivory);
          padding: var(--sp-5);
          max-width: 480px; width: 100%;
          max-height: 85vh; overflow-y: auto;
        }
        .modal__close { position: absolute; top: var(--sp-2); right: var(--sp-2); background: none; border: none; font-size: 1.2rem; }
        .modal__title { font-size: var(--fs-h3); margin-bottom: var(--sp-3); }
      `}</style>
    </div>
  );
}
