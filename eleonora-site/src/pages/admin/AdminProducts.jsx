import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getProducts, adminDeleteProduct } from '../../services/productService';
import { CATEGORY_LABELS } from '../../data/categories';
import { formatPrice } from '../../utils/helpers';
import SEO from '../../components/SEO';
import Button from '../../components/Button';

export default function AdminProducts() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  function reload() {
    setLoading(true);
    getProducts().then((data) => {
      setProducts(data);
      setLoading(false);
    });
  }

  useEffect(reload, []);

  async function handleDelete(id) {
    if (!window.confirm('წავშალო ეს პროდუქტი?')) return;
    await adminDeleteProduct(id);
    reload();
  }

  return (
    <div className="admin-products">
      <SEO title="Admin — Products" />
      <div className="admin-products__header">
        <h1>Products</h1>
        <Link to="/admin/products/new" className="btn">+ დამატება</Link>
      </div>

      {loading ? (
        <p>იტვირთება…</p>
      ) : (
        <table className="admin-table">
          <thead>
            <tr>
              <th>სახელი</th>
              <th>კატეგორია</th>
              <th>ფასი</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {products.map((p) => (
              <tr key={p.id}>
                <td>{p.name}</td>
                <td>{CATEGORY_LABELS[p.category] ?? p.category}</td>
                <td>{formatPrice(p.price)}</td>
                <td className="admin-table__actions">
                  <Link to={`/admin/products/${p.id}/edit`}>რედაქტირება</Link>
                  <button onClick={() => handleDelete(p.id)}>წაშლა</button>
                </td>
              </tr>
            ))}
            {products.length === 0 && (
              <tr><td colSpan={4}>პროდუქტი არ არის.</td></tr>
            )}
          </tbody>
        </table>
      )}

      <style>{`
        .admin-products__header { display: flex; justify-content: space-between; align-items: center; margin-bottom: var(--sp-4); }
        .admin-products__header h1 { font-family: var(--font-display); font-size: 1.8rem; }
        .admin-table { width: 100%; border-collapse: collapse; }
        .admin-table th { text-align: left; font-size: 0.8rem; text-transform: uppercase; letter-spacing: 0.05em; color: var(--c-text-muted); padding-bottom: var(--sp-2); border-bottom: 1px solid var(--c-hairline); }
        .admin-table td { padding: 0.8em 0; border-bottom: 1px solid var(--c-hairline); font-size: 0.9rem; }
        .admin-table__actions { display: flex; gap: var(--sp-3); }
        .admin-table__actions a { text-decoration: underline; }
        .admin-table__actions button { background: none; border: none; color: #a4483a; text-decoration: underline; }
      `}</style>
    </div>
  );
}
