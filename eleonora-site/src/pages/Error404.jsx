import React from 'react';
import { Link } from 'react-router-dom';
import SEO from '../components/SEO';

export default function Error404() {
  return (
    <div className="section container error-404">
      <SEO title="გვერდი ვერ მოიძებნა" />
      <p className="eyebrow">404</p>
      <h1>გვერდი ვერ მოიძებნა</h1>
      <p>საძიებელი გვერდი აღარ არსებობს ან გადატანილია.</p>
      <Link to="/" className="btn">დაბრუნება მთავარ გვერდზე</Link>
      <style>{`
        .error-404 { text-align: center; padding-top: var(--sp-7); padding-bottom: var(--sp-7); }
        .error-404 h1 { font-size: var(--fs-h1); margin: var(--sp-1) 0 var(--sp-3); }
        .error-404 p { color: var(--c-text-muted); margin-bottom: var(--sp-4); }
      `}</style>
    </div>
  );
}
