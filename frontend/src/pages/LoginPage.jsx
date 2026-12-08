import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../components/AuthContext';
import AuthShell from '../components/AuthShell';
const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';
const EMAIL_PATTERN = /^(?=[^@]*[A-Za-z])[^\s@]+@[^\s@]+\.[^\s@]+$/;
export default function LoginPage() {
  const [email, setEmail] = useState(''); const [password, setPassword] = useState(''); const [error, setError] = useState('');
  const { login } = useAuth(); const navigate = useNavigate(); const location = useLocation();
  const submit = async event => {
    event.preventDefault(); setError('');
    try {
      const response = await fetch(`${API_URL}/api/v1/auth/login`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ email, password }) });
      const data = await response.json(); if (!response.ok) throw new Error(data.message || 'Login failed');
      login(data.token, data.customer); navigate(data.customer.role === 'agent' ? '/agent' : '/my-parcels');
    } catch (err) { setError(err.message); }
  };
  return <AuthShell title="Every parcel." highlight="Right on track." description="Book a delivery, follow its journey, and know exactly when it gets there. SwiftParcel keeps every step clear.">
      <div className="auth-card">
        <span className="page-kicker">WELCOME BACK</span>
        <h2>Sign in to SwiftParcel</h2>
        <p className="auth-subtitle">Use your account details to manage bookings and track deliveries.</p>
        {location.state?.signupSuccess && <p className="success-message" role="status">{location.state.signupSuccess}</p>}
        <form className="form" onSubmit={submit}>
          <label>Email address<input type="email" placeholder="you@example.com" autoComplete="email" pattern={EMAIL_PATTERN.source} title="Enter a valid email address with at least one letter before @." value={email} onChange={e => setEmail(e.target.value)} required /></label>
          <label>Password<input type="password" placeholder="Enter your password" autoComplete="current-password" value={password} onChange={e => setPassword(e.target.value)} required /></label>
          {error && <p className="alert-error" role="alert">{error}</p>}
          <button className="primary-button" type="submit">Sign in <span aria-hidden="true">→</span></button>
        </form>
        <p className="form-note">New to SwiftParcel? <Link className="auth-link" to="/signup">Create an account</Link></p>
      </div>
    </AuthShell>;
}
