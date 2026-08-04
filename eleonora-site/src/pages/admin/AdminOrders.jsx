import React, { useEffect, useState } from 'react';
import { listAllOrders, updateOrderStatus } from '../../services/orderService';
import { formatPrice } from '../../utils/helpers';
import SEO from '../../components/SEO';

const STATUSES = ['pending', 'confirmed', 'shipped', 'delivered', 'cancelled'];

export default function AdminOrders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  function reload() {
    setLoading(true);
    listAllOrders()
      .then(setOrders)
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }

  useEffect(reload, []);

  async function handleStatusChange(id, status) {
    await updateOrderStatus(id, status);
    reload();
  }

  return (
    <div className="admin-orders">
      <SEO title="Admin — Orders" />
      <h1>Orders</h1>

      {error && <p className="admin-orders__error">{error}</p>}
      {loading ? (
        <p>იტვირთება…</p>
      ) : orders.length === 0 ? (
        <p className="admin-orders__empty">შეკვეთები ჯერ არ არის.</p>
      ) : (
        <table className="admin-table">
          <thead>
            <tr>
              <th>თარიღი</th>
              <th>მომხმარებელი</th>
              <th>ჯამი</th>
              <th>სტატუსი</th>
            </tr>
          </thead>
          <tbody>
            {orders.map((o) => (
              <tr key={o.id}>
                <td>{new Date(o.createdAt).toLocaleDateString('ka-GE')}</td>
                <td>{o.shipping?.name ?? o.user?.name ?? 'სტუმარი'}</td>
                <td>{formatPrice(o.subtotal)}</td>
                <td>
                  <select value={o.status} onChange={(e) => handleStatusChange(o.id, e.target.value)}>
                    {STATUSES.map((s) => <option key={s} value={s}>{s}</option>)}
                  </select>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

      <style>{`
        .admin-orders h1 { font-family: var(--font-display); font-size: 1.8rem; margin-bottom: var(--sp-4); }
        .admin-orders__error { color: #a4483a; margin-bottom: var(--sp-3); }
        .admin-orders__empty { color: var(--c-text-muted); }
        .admin-table { width: 100%; border-collapse: collapse; }
        .admin-table th { text-align: left; font-size: 0.8rem; text-transform: uppercase; letter-spacing: 0.05em; color: var(--c-text-muted); padding-bottom: var(--sp-2); border-bottom: 1px solid var(--c-hairline); }
        .admin-table td { padding: 0.8em 0; border-bottom: 1px solid var(--c-hairline); font-size: 0.9rem; }
        .admin-table select { padding: 0.4em; border: 1px solid var(--c-hairline); background: transparent; }
      `}</style>
    </div>
  );
}
