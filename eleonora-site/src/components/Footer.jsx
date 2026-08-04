import React from 'react';
import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container site-footer__row">
        <span className="site-footer__logo">ELEONORA</span>
        <p>ელეგანტურობა, რომელიც არ საჭიროებს მსხვერპლს.</p>
        <p className="site-footer__fine">
          © {new Date().getFullYear()} ELEONORA. ყველა უფლება დაცულია. · <Link to="/admin">Admin</Link>
        </p>
      </div>
      <style>{`
        .site-footer {
          border-top: 1px solid var(--c-hairline);
          padding: var(--sp-5) 0;
          background: var(--c-obsidian);
          color: var(--c-text-on-dark);
        }
        .site-footer__row {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: var(--sp-2);
          text-align: center;
        }
        .site-footer__logo {
          font-family: var(--font-display);
          letter-spacing: 0.2em;
          font-size: 1.2rem;
        }
        .site-footer__fine {
          font-size: var(--fs-small);
          color: var(--c-text-muted);
        }
      `}</style>
    </footer>
  );
}
