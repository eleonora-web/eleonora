import React from 'react';

// Placeholder grid — swap for a real Instagram Graph API call once you have
// a token, or just keep manually curated tiles by dropping images in
// src/assets/images/muse/ and mapping them here.
export default function InstagramFeed() {
  const tiles = Array.from({ length: 6 });
  return (
    <section className="instagram-feed">
      <p className="eyebrow">@eleonora</p>
      <div className="instagram-feed__grid">
        {tiles.map((_, i) => (
          <div key={i} className="instagram-feed__tile" aria-hidden="true" />
        ))}
      </div>
      <style>{`
        .instagram-feed { text-align: center; }
        .instagram-feed__grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(120px, 1fr)); gap: 4px; margin-top: var(--sp-3); }
        .instagram-feed__tile {
          aspect-ratio: 1;
          background: repeating-linear-gradient(135deg, var(--c-ivory-dim), var(--c-ivory-dim) 10px, var(--c-ivory) 10px, var(--c-ivory) 20px);
        }
      `}</style>
    </section>
  );
}
