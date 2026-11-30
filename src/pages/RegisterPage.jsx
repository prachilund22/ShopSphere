import React, { useEffect, useState } from 'react';
import { Link, Navigate, useNavigate } from 'react-router-dom';
import { useShopSphere } from '../context/ShopSphereContext';

export function RegisterPage() {
  const navigate = useNavigate();
  const { register, currentUser } = useShopSphere();
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [error, setError] = useState('');

  useEffect(() => {
    if (currentUser) {
      navigate('/profile', { replace: true });
    }
  }, [currentUser, navigate]);

  if (currentUser) {
    return <Navigate to="/profile" replace />;
  }

  const handleSubmit = async (event) => {
    event.preventDefault();
    const result = await register(form);
    if (!result.ok) {
      setError(result.message);
      return;
    }
    navigate('/login', {
      replace: true,
      state: {
        email: form.email,
        message: 'Registration successful. Please login with the same details.'
      }
    });
  };

  return (
    <section className="auth-page container">
      <div className="auth-card">
        <span className="section-kicker">Create account</span>
        <h1>Register for ShopSphere</h1>
        <form className="auth-form" onSubmit={handleSubmit}>
          <label>
            Full Name
            <input type="text" value={form.name} onChange={(event) => setForm({ ...form, name: event.target.value })} required />
          </label>
          <label>
            Email
            <input type="email" value={form.email} onChange={(event) => setForm({ ...form, email: event.target.value })} required />
          </label>
          <label>
            Password
            <input type="password" value={form.password} onChange={(event) => setForm({ ...form, password: event.target.value })} required minLength="4" />
          </label>
          {error && <p className="form-error">{error}</p>}
          <button className="btn btn-primary" type="submit">Register</button>
        </form>
        <p className="auth-switch">
          Already have an account? <Link to="/login">Login here</Link>
        </p>
      </div>
    </section>
  );
}
