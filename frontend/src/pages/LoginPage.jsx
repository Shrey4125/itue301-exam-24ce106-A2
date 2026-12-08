import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../components/AuthContext';
const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';
export default function LoginPage() {
  const [email, setEmail] = useState(''); const [password, setPassword] = useState(''); const [error, setError] = useState('');
  const { login } = useAuth(); const navigate = useNavigate();
  const submit = async event => {
    event.preventDefault(); setError('');
    try {
      const response = await fetch(`${API_URL}/api/v1/auth/login`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ email, password }) });
      const data = await response.json(); if (!response.ok) throw new Error(data.message || 'Login failed');
      login(data.token, data.customer); navigate(data.customer.role === 'agent' ? '/agent' : '/my-parcels');
    } catch (err) { setError(err.message); }
  };
  return <main className="auth-layout">
    <section className="auth-story">
      <div className="story-content">
        <span className="eyebrow"><span className="eyebrow-dot" /> COURIER, WITHOUT THE GUESSWORK</span>
        <h1>Every parcel.<br /><span>Right on track.</span></h1>
        <p className="story-copy">Book a delivery, follow its journey, and know exactly when it gets there. SwiftParcel keeps every step clear.</p>
        <div className="route-card" aria-label="Illustration of a parcel moving from hub to destination">
          <div className="route-top"><strong>Your delivery journey</strong><span>LIVE TRACKING</span></div>
          <div className="route-map"><span className="route-line" /><span className="route-stop" /><span className="route-stop" /></div>
          <div className="route-labels"><span>Origin hub</span><span>Destination</span></div>
        </div>
      </div>
    </section>
    <section className="auth-panel">
      <div className="auth-card">
        <span className="page-kicker">WELCOME BACK</span>
        <h2>Sign in to SwiftParcel</h2>
        <p className="auth-subtitle">Use your account details to manage bookings and track deliveries.</p>
        <form className="form" onSubmit={submit}>
          <label>Email address<input type="email" placeholder="you@example.com" autoComplete="email" value={email} onChange={e => setEmail(e.target.value)} required /></label>
          <label>Password<input type="password" placeholder="Enter your password" autoComplete="current-password" value={password} onChange={e => setPassword(e.target.value)} required /></label>
          {error && <p className="alert-error" role="alert">{error}</p>}
          <button className="primary-button" type="submit">Sign in <span aria-hidden="true">→</span></button>
        </form>
        <p className="form-note">Your deliveries, all in one place. Need an account? Ask your SwiftParcel administrator.</p>
      </div>
    </section>
  </main>;
}
