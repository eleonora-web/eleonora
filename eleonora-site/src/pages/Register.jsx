import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import Input from '../components/Input';
import Button from '../components/Button';
import SEO from '../components/SEO';

export default function Register() {
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const { register } = useAuth();
  const navigate = useNavigate();

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');
    setSubmitting(true);
    try {
      await register(form);
      navigate('/', { replace: true });
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="section container auth-page">
      <SEO title="რეგისტრაცია" />
      <h1>რეგისტრაცია</h1>
      <form className="auth-page__form" onSubmit={handleSubmit}>
        <Input label="სახელი" required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
        <Input label="ელფოსტა" type="email" required value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
        <Input label="პაროლი" type="password" required value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} />
        {error && <p className="auth-page__error">{error}</p>}
        <Button type="submit" disabled={submitting}>{submitting ? 'იქმნება…' : 'რეგისტრაცია'}</Button>
      </form>
      <p className="auth-page__switch">უკვე გაქვს ანგარიში? <Link to="/login">შესვლა</Link></p>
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
