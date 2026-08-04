import React from 'react';
import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import { FiGrid, FiBox, FiPackage, FiUsers, FiLogOut } from 'react-icons/fi';
import { useAuth } from '../../context/AuthContext';

const NAV = [
  { to: '/admin', label: 'Dashboard', icon: FiGrid, end: true },
  { to: '/admin/products', label: 'Products', icon: FiBox },
  { to: '/admin/orders', label: 'Orders', icon: FiPackage },
  { to: '/admin/users', label: 'Users', icon: FiUsers },
];

export default function AdminLayout() {
  const navigate = useNavigate();
  const { logout } = useAuth();

  function handleLogout() {
    logout();
    navigate('/login');
  }

  return (
    <div className="admin-shell">
      <aside className="admin-sidebar">
        <div className="admin-sidebar__logo">ELEONORA <span>Admin</span></div>
        <nav>
          {NAV.map((item) => (
            <NavLink key={item.to} to={item.to} end={item.end} className={({ isActive }) => (isActive ? 'is-active' : '')}>
              <item.icon /> {item.label}
            </NavLink>
          ))}
        </nav>
        <button className="admin-sidebar__logout" onClick={handleLogout}>
          <FiLogOut /> გამოსვლა
        </button>
      </aside>

      <main className="admin-main">
        <Outlet />
      </main>

      <style>{`
        .admin-shell { display: grid; grid-template-columns: 220px 1fr; min-height: 100vh; }
        .admin-sidebar {
          background: var(--c-obsidian);
          color: var(--c-ivory);
          padding: var(--sp-4) var(--sp-3);
          display: flex; flex-direction: column;
          position: sticky; top: 0; height: 100vh;
        }
        .admin-sidebar__logo { font-family: var(--font-display); letter-spacing: 0.08em; margin-bottom: var(--sp-5); font-size: 1.05rem; }
        .admin-sidebar__logo span { display: block; font-size: 0.7rem; letter-spacing: 0.2em; color: var(--c-champagne-deep); text-transform: uppercase; }
        .admin-sidebar nav { display: flex; flex-direction: column; gap: 4px; flex: 1; }
        .admin-sidebar nav a { display: flex; align-items: center; gap: 10px; padding: 0.7em 0.6em; color: var(--c-ivory-dim); font-size: 0.9rem; }
        .admin-sidebar nav a.is-active, .admin-sidebar nav a:hover { color: var(--c-ivory); background: rgba(205,182,146,0.12); }
        .admin-sidebar__logout { display: flex; align-items: center; gap: 10px; background: none; border: none; color: var(--c-ivory-dim); font-size: 0.85rem; padding: 0.7em 0.6em; margin-top: auto; }
        .admin-sidebar__logout:hover { color: var(--c-ivory); }
        .admin-main { padding: var(--sp-5) var(--gutter); background: var(--c-ivory); color: var(--c-obsidian); }
        @media (max-width: 780px) {
          .admin-shell { grid-template-columns: 1fr; }
          .admin-sidebar { position: static; height: auto; flex-direction: row; flex-wrap: wrap; align-items: center; gap: var(--sp-3); }
          .admin-sidebar nav { flex-direction: row; flex-wrap: wrap; }
          .admin-sidebar__logout { margin-top: 0; }
        }
      `}</style>
    </div>
  );
}
