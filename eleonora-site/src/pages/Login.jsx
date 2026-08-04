import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import Input from '../components/Input';
import Button from '../components/Button';
import SEO from '../components/SEO';

export default function Login() {
  const [form, setForm] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');
    setSubmitting(true);
    try {
      const user = await login(form.email, form.password);
      const from = location.state?.from;
      navigate(from ?? (user.role === 'admin' ? '/admin' : '/'), { replace: true });
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="section container auth-page">
      <SEO title="შესვლა" />
      <h1>შესვლა</h1>
      <form className="auth-page__form" onSubmit={handleSubmit}>
        <Input label="ელფოსტა" type="email" required value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
        <Input label="პაროლი" type="password" required value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} />
        {error && <p className="auth-page__error">{error}</p>}
        <Button type="submit" disabled={submitting}>{submitting ? 'შედის…' : 'შესვლა'}</Button>
      </form>
      <p className="auth-page__switch">არ გაქვს ანგარიში? <Link to="/register">დარეგისტრირდი</Link></p>
      <style>{`
        .auth-page { max-width: 420px; }
        .auth-page h1 { font-size: var(--fs-h1); margin-bottom: var(--sp-4); }
        .auth-page__form { display: flex; flex-direction: column; gap: var(--sp-3); }
        .auth-page__error { color: #a4483a; font-size: 0.9rem; }
        .auth-page__switch { margin-top: var(--sp-3); font-size: 0.9rem; color: var(--c-text-muted); }
        .auth-page__switch a { text-decoration: underline; }
      `}</style>
    </div>
  );
}
