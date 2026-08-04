import React from 'react';
import { Link } from 'react-router-dom';

export default function Breadcrumb({ items }) {
  return (
    <nav className="breadcrumb" aria-label="breadcrumb">
      {items.map((item, i) => (
        <span key={i}>
          {item.to ? <Link to={item.to}>{item.label}</Link> : <span>{item.label}</span>}
          {i < items.length - 1 && <span className="breadcrumb__sep"> / </span>}
        </span>
      ))}
      <style>{`
        .breadcrumb { font-size: var(--fs-small); color: var(--c-text-muted); margin-bottom: var(--sp-4); }
        .breadcrumb a:hover { color: var(--c-champagne-deep); }
        .breadcrumb__sep { margin: 0 4px; }
      `}</style>
    </nav>
  );
}
