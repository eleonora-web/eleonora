import React, { useState } from 'react';
import { FiEye, FiEyeOff } from 'react-icons/fi';

export default function Input({ label, id, className = '', type = 'text', ...rest }) {
  const [reveal, setReveal] = useState(false);
  const isPassword = type === 'password';
  const actualType = isPassword && reveal ? 'text' : type;

  return (
    <label className={`field ${className}`.trim()} htmlFor={id}>
      {label && <span className="field__label">{label}</span>}
      <div className="field__wrap">
        <input id={id} className="field__control" type={actualType} {...rest} />
        {isPassword && (
          <button
            type="button"
            className="field__toggle"
            onClick={() => setReveal((r) => !r)}
            aria-label={reveal ? 'პაროლის დამალვა' : 'პაროლის ჩვენება'}
            tabIndex={-1}
          >
            {reveal ? <FiEyeOff /> : <FiEye />}
          </button>
        )}
      </div>
      <style>{`
        .field { display: flex; flex-direction: column; gap: 6px; text-align: left; }
        .field__label { font-size: var(--fs-small); letter-spacing: 0.06em; text-transform: uppercase; color: var(--c-text-muted); }
        .field__wrap { position: relative; display: flex; }
        .field__control {
          width: 100%;
          font-family: var(--font-body);
          padding: 0.75em 1em;
          border: 1px solid var(--c-hairline);
          background: transparent;
          color: var(--c-text-primary);
        }
        .field__control:focus { border-color: var(--c-champagne-deep); outline: none; }
        .field__toggle {
          position: absolute;
          right: 6px;
          top: 50%;
          transform: translateY(-50%);
          background: none;
          border: none;
          color: var(--c-text-muted);
          display: flex;
          align-items: center;
          padding: 6px;
        }
        .field__toggle:hover { color: var(--c-text-primary); }
      `}</style>
    </label>
  );
}
