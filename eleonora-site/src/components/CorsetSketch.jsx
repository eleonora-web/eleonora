import React from 'react';
import { useReveal } from '../hooks/useReveal';

/*
  Abstract, single-line sketch of a corset silhouette. Pure SVG + CSS —
  no image asset needed. On scroll-into-view, the stroke "draws" itself
  using the classic stroke-dasharray/dashoffset trick. This is the one
  signature motion element used across the Heritage page — everything
  else stays quiet by comparison.
*/
export default function CorsetSketch({ className = '' }) {
  const [ref, visible] = useReveal(0.3);

  return (
    <svg
      ref={ref}
      className={className}
      viewBox="0 0 260 420"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="ELEONORA corset silhouette sketch"
    >
      <path
        d="M60 20 C40 60 45 110 60 150 C40 180 34 220 40 260 C46 300 60 330 62 360 C64 385 80 400 100 405
           M200 20 C220 60 215 110 200 150 C220 180 226 220 220 260 C214 300 200 330 198 360 C196 385 180 400 160 405
           M60 150 C90 165 170 165 200 150
           M40 260 C90 275 170 275 220 260
           M100 405 C110 410 150 410 160 405"
        stroke="var(--c-champagne-deep)"
        strokeWidth="1.5"
        strokeLinecap="round"
        pathLength="1000"
        style={{
          strokeDasharray: 1000,
          strokeDashoffset: visible ? 0 : 1000,
          transition: 'stroke-dashoffset 2.4s var(--ease-editorial)',
        }}
      />
    </svg>
  );
}
