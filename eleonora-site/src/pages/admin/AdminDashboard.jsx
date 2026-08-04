import React, { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { getProducts } from '../../services/productService';
import { listAllOrders } from '../../services/orderService';
import { listUsers } from '../../services/authService';
import { CATEGORY_LABELS } from '../../data/categories';
import SEO from '../../components/SEO';

export default function AdminDashboard() {
  const [products, setProducts] = useState([]);
  const [orders, setOrders] = useState([]);
  const [userCount, setUserCount] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      getProducts(),
      listAllOrders().catch(() => []),
      listUsers().catch(() => null),
    ]).then(([productData, orderData, userData]) => {
      setProducts(productData);
      setOrders(orderData);
      setUserCount(userData?.length ?? null);
      setLoading(false);
    });
  }, []);

  const byCategory = useMemo(() => {
    const counts = {};
    for (const p of products) counts[p.category] = (counts[p.category] ?? 0) + 1;
    return counts;
  }, [products]);

  return (
    <div className="admin-dashboard">
      <SEO title="Admin — Dashboard" />
      <h1>Dashboard</h1>

      <div className="admin-dashboard__stats">
        <div className="stat-card">
          <span className="stat-card__label">სულ პროდუქტი</span>
          <strong className="stat-card__value">{loading ? '—' : products.length}</strong>
        </div>
        <div className="stat-card">
          <span className="stat-card__label">შეკვეთები</span>
          <strong className="stat-card__value">{loading ? '—' : orders.length}</strong>
        </div>
        <div className="stat-card">
          <span className="stat-card__label">მომხმარებლები</span>
          <strong className="stat-card__value">{loading ? '—' : userCount ?? '—'}</strong>
        </div>
      </div>

      <h2>კატეგორიების მიხედვით</h2>
      <div className="admin-dashboard__categories">
        {Object.entries(CATEGORY_LABELS).map(([slug, label]) => (
          <div key={slug} className="category-row">
            <span>{label}</span>
            <strong>{byCategory[slug] ?? 0}</strong>
          </div>
        ))}
      </div>

      <Link to="/admin/products/new" className="btn">+ ახალი პროდუქტის დამატება</Link>

      <style>{`
        .admin-dashboard h1 { font-family: var(--font-display); font-size: 1.8rem; margin-bottom: var(--sp-4); }
        .admin-dashboard h2 { font-size: 1.1rem; margin: var(--sp-5) 0 var(--sp-3); }
        .admin-dashboard__stats { display: grid; grid-template-columns: repeat(auto-fit, minmax(160px, 1fr)); gap: var(--sp-3); margin-bottom: var(--sp-4); }
        .stat-card { border: 1px solid var(--c-hairline); padding: var(--sp-3); display: flex; flex-direction: column; gap: 4px; }
        .stat-card__label { font-size: 0.8rem; color: var(--c-text-muted); text-transform: uppercase; letter-spacing: 0.05em; }
        .stat-card__value { font-size: 1.8rem; font-family: var(--font-display); }
        .admin-dashboard__categories { display: flex; flex-direction: column; gap: 2px; margin-bottom: var(--sp-5); max-width: 400px; }
        .category-row { display: flex; justify-content: space-between; padding: 0.6em 0; border-bottom: 1px solid var(--c-hairline); font-size: 0.9rem; }
      `}</style>
    </div>
  );
}
