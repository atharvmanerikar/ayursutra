import React, { useContext, useState } from 'react';
import { useNavigate, Navigate } from 'react-router-dom';
import AppContext from '../context/AppContext';

export default function Login() {
  const navigate = useNavigate();
  const { userRole, setUserRole, currentUser, setCurrentUser } = useContext(AppContext) || {};
  const [form, setForm] = useState({ role: 'patient', name: '', email: '' });

  if (userRole && currentUser) {
    const dest = userRole === 'patient' ? '/patient' : userRole === 'doctor' ? '/doctor' : '/admin';
    return <Navigate to={dest} replace />;
  }

  function submit(e) {
    e.preventDefault();
    if (!form.name || !form.role) return;
    setUserRole && setUserRole(form.role);
    setCurrentUser && setCurrentUser({ name: form.name, email: form.email || `${form.name.toLowerCase().replace(/\s+/g,'')}@example.com`, role: form.role });
    const dest = form.role === 'patient' ? '/patient' : form.role === 'doctor' ? '/doctor' : '/admin';
    navigate(dest, { replace: true });
  }

  return (
    <main className="container" style={{ padding: '2rem 0', position: 'relative', zIndex: 1 }}>
      <div style={{ maxWidth: 520, margin: '0 auto' }}>
        <h1 style={{ marginBottom: '1rem' }}>Login</h1>
        <p style={{ color: 'var(--text-secondary)', marginBottom: '1.5rem' }}>Select your role to access your dedicated dashboard. Other dashboards will remain hidden.</p>
        <form onSubmit={submit}>
          <div className="form-group">
            <label>I am a</label>
            <select value={form.role} onChange={(e) => setForm({ ...form, role: e.target.value })}>
              <option value="patient">Patient</option>
              <option value="doctor">Doctor</option>
              <option value="admin">Admin</option>
            </select>
          </div>
          <div className="form-group">
            <label>Full Name</label>
            <input type="text" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="Your name" required />
          </div>
          <div className="form-group">
            <label>Email (optional)</label>
            <input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder="you@example.com" />
          </div>
          <button className="btn btn-primary" type="submit">Continue</button>
        </form>
      </div>
    </main>
  );
}
