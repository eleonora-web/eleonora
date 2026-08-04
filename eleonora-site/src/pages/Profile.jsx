import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import Button from '../components/Button';
import SEO from '../components/SEO';

export default function Profile() {
  const { user, loading, logout } = useAuth();

  if (loading) return <p className="section container">იტვირთება…</p>;
  if (!user) return <Navigate to="/login" replace />;

  return (
    <div className="section container profile">
      <SEO title="პროფილი" />
      <h1>პროფილი</h1>
      <div className="profile__card">
        <p><strong>სახელი:</strong> {user.name}</p>
        <p><strong>ელფოსტა:</strong> {user.email}</p>
        <p><strong>როლი:</strong> {user.role === 'admin' ? 'ადმინი' : 'მომხმარებელი'}</p>
      </div>
      <Button variant="ghost" onClick={logout}>გამოსვლა</Button>
      <style>{`
        .profile h1 { font-size: var(--fs-h1); margin-bottom: var(--sp-3); }
        .profile__card { border: 1px solid var(--c-hairline); padding: var(--sp-4); margin-bottom: var(--sp-4); max-width: 420px; display: flex; flex-direction: column; gap: 8px; }
      `}</style>
    </div>
  );
}
