import { useEffect, useState } from 'react';
import { Link, Navigate, useLocation, useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import {
  AlertCircle,
  ArrowRight,
  Eye,
  EyeOff,
  Lock,
  Mail,
  ShieldCheck,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { EMAIL_REGEX } from '../utils/authUtils';
import Button from '../components/Button';
import BrandLogo from '../components/BrandLogo';

export default function Login() {
  const { isAuthenticated, isAdmin, login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const redirectTo = location.state?.from || '/account';

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    setError('');
  }, [email, password]);

  if (isAuthenticated) {
    return <Navigate to={isAdmin ? '/admin/dashboard' : '/account'} replace />;
  }

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!EMAIL_REGEX.test(email.trim().toLowerCase())) {
      setError('Please enter a valid email address.');
      return;
    }
    if (!password) {
      setError('Please enter your password.');
      return;
    }

    setSubmitting(true);
    try {
      const result = await login({ email: email.trim(), password });
      if (!result.ok) {
        setError(result.error);
        return;
      }
      toast.success(`Welcome back, ${result.user.fullName}!`);
      if (result.user.role === 'ADMIN') {
        navigate('/admin/dashboard', { replace: true });
      } else {
        navigate(redirectTo, { replace: true });
      }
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
            <span className="badge badge-mint" style={{ marginBottom: 12 }}>
              <ShieldCheck size={13} aria-hidden="true" />
              JWT HttpOnly Cookie Auth
            </span>
            <h1>Sign in to SteroidSafe</h1>
            <p>Access your personalized dashboard, quiz history, and weekly fitness plans.</p>
          </div>

          {error && (
            <div className="auth-error-banner" role="alert">
              <AlertCircle size={18} aria-hidden="true" />
              <span>{error}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} noValidate>
            <div className="form-group">
              <label className="form-label" htmlFor="login-email">
                Email Address
              </label>
              <div className="input-icon-wrap">
                <Mail size={18} className="input-icon-left" aria-hidden="true" />
                <input
                  id="login-email"
                  type="email"
                  className="form-control with-left-icon"
                  placeholder="you@example.com"
                  autoComplete="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="login-password">
                Password
              </label>
              <div className="input-icon-wrap">
                <Lock size={18} className="input-icon-left" aria-hidden="true" />
                <input
                  id="login-password"
                  type={showPassword ? 'text' : 'password'}
                  className="form-control with-left-icon with-right-icon"
                  placeholder="Enter your password"
                  autoComplete="current-password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
                <button
                  type="button"
                  className="input-icon-right"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            <div className="auth-row-between">
              <span style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>
                Session stored via secure HttpOnly cookie
              </span>
              <Link to="/forgot-password" className="auth-link">
                Forgot password?
              </Link>
            </div>

            <Button
              type="submit"
              variant="primary"
              size="lg"
              disabled={submitting}
              style={{ width: '100%', marginTop: 10 }}
            >
              {submitting ? 'Signing in...' : 'Login'}
              <ArrowRight size={17} aria-hidden="true" />
            </Button>
          </form>

          <p className="auth-footer-text">
            Don&rsquo;t have an account yet?{' '}
            <Link to="/register" className="auth-link">
              Create an account
            </Link>
          </p>
        </div>
      </div>
    </section>
  );
}
