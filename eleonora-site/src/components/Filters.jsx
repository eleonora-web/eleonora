import React from 'react';
import { CATEGORIES } from '../data/categories';
import { COLORS } from '../data/colors';
import { SIZES } from '../data/sizes';
import Select from './Select';

export default function Filters({ filters, onChange }) {
  function toggleArrayValue(key, value) {
    const current = filters[key];
    const next = current.includes(value) ? current.filter((v) => v !== value) : [...current, value];
    onChange({ ...filters, [key]: next });
  }

  return (
    <aside className="filters">
      <div className="filters__group">
        <h3 className="filters__title">კატეგორია</h3>
        {CATEGORIES.map((cat) => (
          <label key={cat.slug} className="filters__checkbox">
            <input
              type="checkbox"
              checked={filters.categories.includes(cat.slug)}
              onChange={() => toggleArrayValue('categories', cat.slug)}
            />
            {cat.label}
          </label>
        ))}
      </div>

      <div className="filters__group">
        <h3 className="filters__title">ფერი</h3>
        {COLORS.map((c) => (
          <label key={c.name} className="filters__checkbox">
            <input
              type="checkbox"
              checked={filters.colors.includes(c.name)}
              onChange={() => toggleArrayValue('colors', c.name)}
            />
            <span className="filters__swatch" style={{ background: c.hex }} />
            {c.name}
          </label>
        ))}
      </div>

      <div className="filters__group">
        <h3 className="filters__title">ზომა</h3>
        <div className="filters__sizes">
          {SIZES.map((size) => (
            <button
              key={size}
              className={`filters__size ${filters.sizes.includes(size) ? 'is-active' : ''}`}
              onClick={() => toggleArrayValue('sizes', size)}
              type="button"
            >
              {size}
            </button>
          ))}
        </div>
      </div>

      <div className="filters__group">
        <Select label="სორტირება" value={filters.sort} onChange={(e) => onChange({ ...filters, sort: e.target.value })}>
          <option value="default">ჩვეულებრივი</option>
          <option value="name-asc">სახელი A–Z</option>
          <option value="name-desc">სახელი Z–A</option>
        </Select>
      </div>

      <style>{`
        .filters { display: flex; flex-direction: column; gap: var(--sp-4); }
        .filters__title { font-size: var(--fs-small); letter-spacing: 0.1em; text-transform: uppercase; color: var(--c-text-muted); margin-bottom: var(--sp-2); }
        .filters__checkbox { display: flex; align-items: center; gap: 8px; font-size: 0.9rem; padding: 4px 0; cursor: pointer; }
        .filters__swatch { width: 12px; height: 12px; border-radius: 50%; display: inline-block; border: 1px solid var(--c-hairline); }
        .filters__sizes { display: flex; gap: 6px; flex-wrap: wrap; }
        .filters__size { width: 34px; height: 34px; border: 1px solid var(--c-hairline); background: transparent; font-size: 0.75rem; }
        .filters__size.is-active { background: var(--c-text-primary); color: var(--c-ivory); border-color: var(--c-text-primary); }
      `}</style>
    </aside>
  );
}
