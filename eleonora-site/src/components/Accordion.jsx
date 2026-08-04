import React, { useState } from 'react';
import { FiChevronDown } from 'react-icons/fi';

export default function Accordion({ items }) {
  const [openIndex, setOpenIndex] = useState(null);
  return (
    <div className="accordion">
      {items.map((item, i) => {
        const isOpen = openIndex === i;
        return (
          <div key={item.title} className="accordion__item">
            <button
              className="accordion__trigger"
              aria-expanded={isOpen}
              onClick={() => setOpenIndex(isOpen ? null : i)}
            >
              <span>{item.title}</span>
              <FiChevronDown style={{ transform: isOpen ? 'rotate(180deg)' : 'none', transition: 'transform var(--dur-fast)' }} />
            </button>
            {isOpen && <div className="accordion__body">{item.body}</div>}
          </div>
        );
      })}
      <style>{`
        .accordion__item { border-bottom: 1px solid var(--c-hairline); }
        .accordion__trigger {
          width: 100%;
          display: flex; justify-content: space-between; align-items: center;
          background: none; border: none;
          padding: var(--sp-3) 0;
          font-size: 1rem; color: var(--c-text-primary);
          text-align: left;
        }
        .accordion__body { padding-bottom: var(--sp-3); color: var(--c-text-muted); }
      `}</style>
    </div>
  );
}
