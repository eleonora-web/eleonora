import React, { useEffect, useState } from 'react';
import { listUsers } from '../../services/authService';
import SEO from '../../components/SEO';

export default function AdminUsers() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    listUsers()
      .then(setUsers)
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="admin-users">
      <SEO title="Admin — Users" />
      <h1>Users</h1>

      {error && <p className="admin-users__error">{error}</p>}
      {loading ? (
        <p>იტვირთება…</p>
      ) : (
        <table className="admin-table">
          <thead>
            <tr><th>სახელი</th><th>ელფოსტა</th><th>როლი</th></tr>
          </thead>
          <tbody>
            {users.map((u) => (
              <tr key={u.id}>
                <td>{u.name}</td>
                <td>{u.email}</td>
                <td>{u.role === 'admin' ? 'ადმინი' : 'მომხმარებელი'}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

      <style>{`
        .admin-users h1 { font-family: var(--font-display); font-size: 1.8rem; margin-bottom: var(--sp-4); }
        .admin-users__error { color: #a4483a; margin-bottom: var(--sp-3); }
        .admin-table { width: 100%; border-collapse: collapse; }
        .admin-table th { text-align: left; font-size: 0.8rem; text-transform: uppercase; letter-spacing: 0.05em; color: var(--c-text-muted); padding-bottom: var(--sp-2); border-bottom: 1px solid var(--c-hairline); }
        .admin-table td { padding: 0.8em 0; border-bottom: 1px solid var(--c-hairline); font-size: 0.9rem; }
      `}</style>
    </div>
  );
}
