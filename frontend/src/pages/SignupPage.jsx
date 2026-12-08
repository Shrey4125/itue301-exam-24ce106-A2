import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import AuthShell from '../components/AuthShell';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';
const EMAIL_PATTERN = /^(?=[^@]*[A-Za-z])[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PASSWORD_PATTERN = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9\s])\S{8,}$/;

export default function SignupPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const submit = async event => {
    event.preventDefault();
    setError('');
    if (password !== confirmPassword) {
      setError('Passwords do not match.');
      return;
    }

    setLoading(true);
    try {
      const response = await fetch(`${API_URL}/api/v1/auth/register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, phone, password })
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.message || 'Unable to create your account.');
      navigate('/', { state: { signupSuccess: 'Account created. Sign in to book and track parcels.' } });
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return <AuthShell title="Send with confidence." highlight="Start right here." description="Create your SwiftParcel account to book deliveries and keep every shipment in view.">
    <div className="auth-card signup-card">
      <span className="page-kicker">GET STARTED</span>
      <h2>Create your account</h2>
      <p className="auth-subtitle">It only takes a moment to get your deliveries moving.</p>
      <form className="form" onSubmit={submit}>
        <label>Full name<input type="text" autoComplete="name" placeholder="Your name" value={name} onChange={e => setName(e.target.value)} required /></label>
        <label>Email address<input type="email" autoComplete="email" placeholder="you@example.com" pattern={EMAIL_PATTERN.source} title="Enter a valid email address with at least one letter before @." value={email} onChange={e => setEmail(e.target.value)} required /></label>
        <label>Phone number<input type="tel" autoComplete="tel" placeholder="Your phone number" value={phone} onChange={e => setPhone(e.target.value)} required /></label>
        <label>Password
          <input type="password" autoComplete="new-password" placeholder="Create a password" pattern={PASSWORD_PATTERN.source} title="Use at least 8 characters with uppercase, lowercase, a number, and a symbol." value={password} onChange={e => setPassword(e.target.value)} required />
          <span className="password-hint">At least 8 characters, with uppercase, lowercase, a number, and a symbol.</span>
        </label>
        <label>Confirm password<input type="password" autoComplete="new-password" placeholder="Enter your password again" value={confirmPassword} onChange={e => setConfirmPassword(e.target.value)} required /></label>
        {error && <p className="alert-error" role="alert">{error}</p>}
        <button className="primary-button" type="submit" disabled={loading}>{loading ? 'Creating account…' : <>Create account <span aria-hidden="true">→</span></>}</button>
      </form>
      <p className="form-note">Already have an account? <Link className="auth-link" to="/">Sign in</Link></p>
    </div>
  </AuthShell>;
}
