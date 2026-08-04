import React from 'react';

export default function Loader() {
  return (
    <div className="loader" role="status" aria-live="polite">
      <span className="loader__mark">ELEONORA</span>
      <span className="visually-hidden">იტვირთება…</span>
      <style>{`
        .loader {
          min-height: 60vh;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .loader__mark {
          font-family: var(--font-display);
          letter-spacing: 0.3em;
          font-size: 1.1rem;
          color: var(--c-champagne-deep);
          animation: loaderPulse 1.6s ease-in-out infinite;
        }
        @keyframes loaderPulse {
          0%, 100% { opacity: 0.35; }
          50% { opacity: 1; }
        }
      `}</style>
    </div>
  );
}
