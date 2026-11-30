import React, { useEffect, useState } from 'react';
import { Link, Navigate, useLocation, useNavigate } from 'react-router-dom';
import { useShopSphere } from '../context/ShopSphereContext';

export function LoginPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const { login, currentUser } = useShopSphere();
  const [form, setForm] = useState({ email: location.state?.email || '', password: '' });
  const [error, setError] = useState('');

  useEffect(() => {
    if (currentUser) {
      navigate('/', { replace: true });
    }
  }, [currentUser, navigate]);

  if (currentUser) {
    return <Navigate to="/" replace />;
  }

  const handleSubmit = async (event) => {
    event.preventDefault();
    const result = await login(form);
    if (!result.ok) {
      setError(result.message);
      return;
    }
    navigate('/', { replace: true });
  };

  return (
    <section className="auth-page container">
      <div className="auth-card">
        <span className="section-kicker">Welcome back</span>
        <h1>Login to ShopSphere</h1>
        {location.state?.message && <p className="form-error">{location.state.message}</p>}
        <form className="auth-form" onSubmit={handleSubmit}>
          <label>
            Email
            <input type="email" value={form.email} onChange={(event) => setForm({ ...form, email: event.target.value })} required />
          </label>
          <label>
            Password
            <input type="password" value={form.password} onChange={(event) => setForm({ ...form, password: event.target.value })} required />
          </label>
          {error && <p className="form-error">{error}</p>}
          <button className="btn btn-primary" type="submit">Login</button>
        </form>
        <p className="auth-switch">
          New user? <Link to="/register">Register here</Link>
        </p>
      </div>
    </section>
  );
}
