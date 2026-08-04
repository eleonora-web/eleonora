import React from 'react';

export default function Select({ label, id, children, className = '', ...rest }) {
  return (
    <label className={`field ${className}`.trim()} htmlFor={id}>
      {label && <span className="field__label">{label}</span>}
      <select id={id} className="field__control" {...rest}>
        {children}
      </select>
      <style>{`
        .field { display: flex; flex-direction: column; gap: 6px; text-align: left; }
        .field__label { font-size: var(--fs-small); letter-spacing: 0.06em; text-transform: uppercase; color: var(--c-text-muted); }
        .field__control {
          font-family: var(--font-body);
          padding: 0.75em 1em;
          border: 1px solid var(--c-hairline);
          background: var(--c-ivory);
          color: var(--c-text-primary);
        }
      `}</style>
    </label>
  );
}
