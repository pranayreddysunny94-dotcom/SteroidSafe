import { useState } from 'react';
import { Link, Navigate, useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import {
  AlertCircle,
  ArrowRight,
  Eye,
  EyeOff,
  Info,
  Lock,
  Mail,
  ShieldCheck,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { EMAIL_REGEX } from '../utils/authUtils';
import Button from '../components/Button';
import BrandLogo from '../components/BrandLogo';

export default function AdminLogin() {
  const { isAuthenticated, isAdmin, login, logout } = useAuth();
  const navigate = useNavigate();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPw, setShowPw] = useState(false);
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  if (isAuthenticated && isAdmin) {
    return <Navigate to="/admin/dashboard" replace />;
  }

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!EMAIL_REGEX.test(email.trim().toLowerCase())) {
      setError('Please enter a valid admin email address.');
      return;
    }
    if (!password) {
      setError('Please enter your administrator password.');
      return;
    }

    setSubmitting(true);
    try {
      const res = await login({ email: email.trim(), password });
      if (!res.ok) {
        setError(res.error);
        return;
      }
      if (res.user.role !== 'ADMIN') {
        await logout();
        setError('Access denied: This account does not have administrator privileges.');
        return;
      }
      toast.success(`Signed in as ${res.user.fullName}.`);
      navigate('/admin/dashboard', { replace: true });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="auth-page">
      <div className="container auth-container">
        <div className="card auth-card">
          <div className="auth-card-head">
            <Link to="/" aria-label="SteroidSafe Home" style={{ display: 'inline-flex', marginBottom: 18 }}>
              <BrandLogo />
            </Link>
            <div style={{ display: 'flex', justifyContent: 'center', gap: 8, marginBottom: 12 }}>
              <span className="badge badge-danger">
                <ShieldCheck size={12} aria-hidden="true" />
                Protected Admin Portal
              </span>
            </div>
            <h1>Administrator Sign In</h1>
            <p>Sign in with an ADMIN account configured securely on the Spring Boot backend.</p>
          </div>

          <div className="disclaimer-banner mint" style={{ marginBottom: 20 }}>
            <Info size={18} aria-hidden="true" />
            <p>
              No admin credentials are stored in frontend code. The first administrator account is
              initialized via backend environment variables (<code>INITIAL_ADMIN_EMAIL</code> &amp;{' '}
              <code>INITIAL_ADMIN_PASSWORD</code>) hashed with BCrypt.
            </p>
          </div>

          {error && (
            <div className="auth-error-banner" role="alert">
              <AlertCircle size={18} aria-hidden="true" />
              <span>{error}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} noValidate>
            <div className="form-group">
              <label className="form-label" htmlFor="admin-email">
                Admin Email Address
              </label>
              <div className="input-icon-wrap">
                <Mail size={18} className="input-icon-left" aria-hidden="true" />
                <input
                  id="admin-email"
                  type="email"
                  className="form-control with-left-icon"
                  placeholder="admin@example.com"
                  autoComplete="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="admin-password">
                Password
              </label>
              <div className="input-icon-wrap">
                <Lock size={18} className="input-icon-left" aria-hidden="true" />
                <input
                  id="admin-password"
                  type={showPw ? 'text' : 'password'}
                  className="form-control with-left-icon with-right-icon"
                  placeholder="Enter admin password"
                  autoComplete="current-password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
                <button
                  type="button"
                  className="input-icon-right"
                  onClick={() => setShowPw((prev) => !prev)}
                  aria-label={showPw ? 'Hide password' : 'Show password'}
                >
                  {showPw ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            <Button
              type="submit"
              variant="primary"
              size="lg"
              disabled={submitting}
              style={{ width: '100%' }}
            >
              {submitting ? 'Verifying...' : 'Sign In as Administrator'}
              <ArrowRight size={17} aria-hidden="true" />
            </Button>
          </form>

          <p className="auth-footer-text">
            Normal user?{' '}
            <Link to="/login" className="auth-link">
              User Login
            </Link>
          </p>
        </div>
      </div>
    </section>
  );
}
