import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

// Real auth now (see AuthContext) — no more demo password. Logging in as
// the admin user created by `npm run seed` in eleonora-backend is what
// unlocks /admin.
export default function AdminGate({ children }) {
  const { user, loading, isAdmin } = useAuth();
  const location = useLocation();

  if (loading) return <p style={{ padding: '4rem', textAlign: 'center' }}>იტვირთება…</p>;

  if (!user) {
    return <Navigate to="/login" state={{ from: location.pathname }} replace />;
  }

  if (!isAdmin) {
    return (
      <div style={{ padding: '4rem', textAlign: 'center' }}>
        <h1>წვდომა შეზღუდულია</h1>
        <p>ეს ანგარიში არ არის ადმინისტრატორი.</p>
      </div>
    );
  }

  return children;
}
