import React from 'react';
import { FaStar, FaRegStar } from 'react-icons/fa';

export default function Rating({ value = 0, max = 5 }) {
  return (
    <span className="rating" aria-label={`შეფასება ${value} ${max}-დან`}>
      {Array.from({ length: max }).map((_, i) =>
        i < value ? <FaStar key={i} /> : <FaRegStar key={i} />
      )}
      <style>{`
        .rating { display: inline-flex; gap: 2px; color: var(--c-champagne-deep); font-size: 0.85rem; }
      `}</style>
    </span>
  );
}
