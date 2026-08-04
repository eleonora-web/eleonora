import React from 'react';

export default function Pagination({ page, totalPages, onChange }) {
  if (totalPages <= 1) return null;
  return (
    <nav className="pagination" aria-label="გვერდები">
      {Array.from({ length: totalPages }).map((_, i) => {
        const p = i + 1;
        return (
          <button
            key={p}
            className={`pagination__btn ${p === page ? 'is-active' : ''}`}
            onClick={() => onChange(p)}
            aria-current={p === page ? 'page' : undefined}
          >
            {p}
          </button>
        );
      })}
      <style>{`
        .pagination { display: flex; gap: var(--sp-1); justify-content: center; margin-top: var(--sp-5); }
        .pagination__btn {
          width: 34px; height: 34px;
          border: 1px solid var(--c-hairline);
          background: transparent;
          color: var(--c-text-primary);
        }
        .pagination__btn.is-active { background: var(--c-text-primary); color: var(--c-ivory); }
      `}</style>
    </nav>
  );
}
