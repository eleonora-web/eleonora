import React from 'react';

/** Generic skeleton block — pass an aspectRatio ("3/4") or explicit height. */
export default function Skeleton({ aspectRatio = '3 / 4', height, className = '' }) {
  return (
    <div
      className={`skeleton ${className}`.trim()}
      style={height ? { height } : { aspectRatio }}
      aria-hidden="true"
    >
      <style>{`
        .skeleton {
          width: 100%;
          background: var(--c-ivory-dim);
          animation: skeletonPulse 1.4s ease-in-out infinite;
        }
        @keyframes skeletonPulse { 0%, 100% { opacity: 0.5; } 50% { opacity: 0.9; } }
      `}</style>
    </div>
  );
}
