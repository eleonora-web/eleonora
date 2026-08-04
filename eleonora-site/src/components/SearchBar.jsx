import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { FiSearch } from 'react-icons/fi';

export default function SearchBar({ onSubmit, autoFocus, initialValue = '' }) {
  const [value, setValue] = useState(initialValue);
  const navigate = useNavigate();

  function handleSubmit(e) {
    e.preventDefault();
    navigate(`/shop?q=${encodeURIComponent(value)}`);
    onSubmit?.(value);
  }

  return (
    <form className="search-bar" onSubmit={handleSubmit} role="search">
      <FiSearch aria-hidden="true" />
      <input
        type="search"
        value={value}
        autoFocus={autoFocus}
        onChange={(e) => setValue(e.target.value)}
        placeholder="მოძებნე პროდუქტი…"
        aria-label="მოძებნე პროდუქტი"
      />
      <style>{`
        .search-bar { display: flex; align-items: center; gap: var(--sp-2); border-bottom: 1px solid var(--c-hairline); padding: var(--sp-1) 0; }
        .search-bar input { flex: 1; border: none; background: none; font-family: var(--font-body); font-size: 1rem; color: var(--c-text-primary); }
        .search-bar input:focus { outline: none; }
      `}</style>
    </form>
  );
}
