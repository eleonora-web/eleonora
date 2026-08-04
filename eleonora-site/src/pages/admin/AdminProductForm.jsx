import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
  getProductById,
  adminAddProduct,
  adminUpdateProduct,
  adminUploadProductImage,
} from '../../services/productService';
import { CATEGORIES } from '../../data/categories';
import { COLORS } from '../../data/colors';
import { SIZES } from '../../data/sizes';
import Input from '../../components/Input';
import Select from '../../components/Select';
import Button from '../../components/Button';
import SEO from '../../components/SEO';

const EMPTY_FORM = {
  name: '',
  category: CATEGORIES[0].slug,
  price: 0,
  image: '',
  description: '',
  colors: [],
  sizes: [],
};

export default function AdminProductForm() {
  const { id } = useParams();
  const navigate = useNavigate();
  const isEdit = Boolean(id);

  const [form, setForm] = useState(EMPTY_FORM);
  const [loading, setLoading] = useState(isEdit);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!isEdit) return;
    getProductById(id).then((p) => {
      if (p) setForm({ ...EMPTY_FORM, ...p });
      setLoading(false);
    });
  }, [id, isEdit]);

  function update(key, value) {
    setForm((f) => ({ ...f, [key]: value }));
  }

  function toggleArrayValue(key, value) {
    setForm((f) => ({
      ...f,
      [key]: f[key].includes(value) ? f[key].filter((v) => v !== value) : [...f[key], value],
    }));
  }

  async function handleFileChange(e) {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    setError('');
    try {
      const url = await adminUploadProductImage(file);
      update('image', url);
    } catch (err) {
      setError(err.message);
    } finally {
      setUploading(false);
    }
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setSaving(true);
    setError('');
    try {
      if (isEdit) {
        await adminUpdateProduct(id, form);
      } else {
        await adminAddProduct(form);
      }
      navigate('/admin/products');
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  }

  if (loading) return <p>იტვირთება…</p>;

  return (
    <div className="admin-product-form">
      <SEO title={isEdit ? 'Admin — პროდუქტის რედაქტირება' : 'Admin — ახალი პროდუქტი'} />
      <h1>{isEdit ? 'პროდუქტის რედაქტირება' : 'ახალი პროდუქტი'}</h1>

      <form onSubmit={handleSubmit} className="admin-product-form__grid">
        <Input label="სახელი" required value={form.name} onChange={(e) => update('name', e.target.value)} />

        <Select label="კატეგორია" value={form.category} onChange={(e) => update('category', e.target.value)}>
          {CATEGORIES.map((c) => <option key={c.slug} value={c.slug}>{c.label}</option>)}
        </Select>

        <Input
          label="ფასი (₾)"
          type="number"
          min="0"
          value={form.price === 0 ? '' : form.price}
          placeholder="0"
          onChange={(e) => update('price', e.target.value === '' ? 0 : Number(e.target.value))}
        />

        <div className="field">
          <span className="field__label">ფოტო</span>
          {form.image && <img src={form.image} alt="" className="admin-product-form__preview" />}
          <input type="file" accept="image/*" onChange={handleFileChange} disabled={uploading} />
          {uploading && <p className="admin-product-form__hint">იტვირთება…</p>}
        </div>

        <label className="field">
          <span className="field__label">აღწერა</span>
          <textarea
            className="field__control"
            rows={4}
            value={form.description}
            onChange={(e) => update('description', e.target.value)}
          />
        </label>

        <div className="admin-product-form__chips">
          <span className="field__label">ფერები</span>
          <div className="admin-product-form__chip-row">
            {COLORS.map((c) => (
              <button
                type="button"
                key={c.name}
                className={`chip ${form.colors.includes(c.name) ? 'is-active' : ''}`}
                onClick={() => toggleArrayValue('colors', c.name)}
              >
                {c.name}
              </button>
            ))}
          </div>
        </div>

        <div className="admin-product-form__chips">
          <span className="field__label">ზომები</span>
          <div className="admin-product-form__chip-row">
            {SIZES.map((s) => (
              <button
                type="button"
                key={s}
                className={`chip ${form.sizes.includes(s) ? 'is-active' : ''}`}
                onClick={() => toggleArrayValue('sizes', s)}
              >
                {s}
              </button>
            ))}
          </div>
        </div>

        {error && <p className="admin-product-form__error">{error}</p>}

        <div className="admin-product-form__actions">
          <Button type="submit" disabled={saving || uploading}>{saving ? 'ინახება…' : 'შენახვა'}</Button>
          <Button type="button" variant="ghost" onClick={() => navigate('/admin/products')}>გაუქმება</Button>
        </div>
      </form>

      <style>{`
        .admin-product-form h1 { font-family: var(--font-display); font-size: 1.6rem; margin-bottom: var(--sp-4); }
        .admin-product-form__grid { display: flex; flex-direction: column; gap: var(--sp-3); max-width: 560px; }
        .admin-product-form__hint { font-size: 0.8rem; color: var(--c-text-muted); }
        .admin-product-form__preview { width: 120px; aspect-ratio: 3/4; object-fit: cover; margin-bottom: 8px; background: var(--c-ivory-dim); }
        .admin-product-form__error { color: #a4483a; font-size: 0.9rem; }
        .field { display: flex; flex-direction: column; gap: 6px; }
        .field__label { font-size: var(--fs-small); text-transform: uppercase; letter-spacing: 0.06em; color: var(--c-text-muted); }
        .field__control { font-family: var(--font-body); padding: 0.75em 1em; border: 1px solid var(--c-hairline); background: transparent; color: var(--c-text-primary); }
        .admin-product-form__chip-row { display: flex; gap: 6px; flex-wrap: wrap; margin-top: 4px; }
        .chip { border: 1px solid var(--c-hairline); background: transparent; padding: 0.4em 0.9em; font-size: 0.8rem; }
        .chip.is-active { background: var(--c-text-primary); color: var(--c-ivory); border-color: var(--c-text-primary); }
        .admin-product-form__actions { display: flex; gap: var(--sp-2); margin-top: var(--sp-2); }
      `}</style>
    </div>
  );
}
