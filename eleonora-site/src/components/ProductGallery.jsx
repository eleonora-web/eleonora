import React, { useState } from 'react';
import { resolveImage } from '../utils/helpers';

export default function ProductGallery({ category, images, name }) {
  const [active, setActive] = useState(0);

  return (
    <div className="gallery">
      <div className="gallery__main">
        {images[active] ? (
          <img src={resolveImage(category, images[active])} alt={name} />
        ) : (
          <div className="gallery__placeholder" aria-hidden="true" />
        )}
      </div>
      {images.length > 1 && (
        <div className="gallery__thumbs">
          {images.map((img, i) => (
            <button
              key={img + i}
              className={`gallery__thumb ${i === active ? 'is-active' : ''}`}
              onClick={() => setActive(i)}
              aria-label={`სურათი ${i + 1}`}
            >
              <img src={resolveImage(category, img)} alt="" />
            </button>
          ))}
        </div>
      )}
      <style>{`
        .gallery__main { aspect-ratio: 3 / 4; overflow: hidden; background: var(--c-ivory-dim); }
        .gallery__main img { width: 100%; height: 100%; object-fit: cover; transition: transform var(--dur-slow) var(--ease-editorial); }
        .gallery__main:hover img { transform: scale(1.15); }
        .gallery__placeholder {
          width: 100%; height: 100%;
          background: repeating-linear-gradient(135deg, var(--c-ivory-dim), var(--c-ivory-dim) 10px, var(--c-ivory) 10px, var(--c-ivory) 20px);
        }
        .gallery__thumbs { display: flex; gap: var(--sp-1); margin-top: var(--sp-2); }
        .gallery__thumb { width: 64px; aspect-ratio: 3/4; border: 1px solid transparent; padding: 0; overflow: hidden; }
        .gallery__thumb.is-active { border-color: var(--c-champagne-deep); }
        .gallery__thumb img { width: 100%; height: 100%; object-fit: cover; }
      `}</style>
    </div>
  );
}
