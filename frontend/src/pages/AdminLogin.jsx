import { useState } from 'react';
import { Link, Navigate, useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import {
  AlertCircle,
  ArrowRight,
  Eye,
  EyeOff,
  Lock,
  Mail,
  RotateCcw,
  ShieldAlert,
  ShieldCheck,
  User,
} from 'lucide-react';
import { useAdminAuth } from '../context/AdminAuthContext';
import { EMAIL_REGEX, validatePassword } from '../utils/authUtils';
import Button from '../components/Button';
import BrandLogo from '../components/BrandLogo';

export default function AdminLogin() {
  const { isAdminAuthenticated, hasAdminAccount, setupAdminAccount, loginAdmin, resetLocalAdmin } = useAdminAuth();
  const navigate = useNavigate();

  const [mode, setMode] = useState(hasAdminAccount ? 'login' : 'setup');
  const [name, setName] = useState('Demo Administrator');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPw, setShowPw] = useState(false);
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  if (isAdminAuthenticated) {
    return <Navigate to="/admin/dashboard" replace />;
  }

  const effectiveMode = hasAdminAccount ? 'login' : mode;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    if (!EMAIL_REGEX.test(email.trim().toLowerCase())) {
      setError('Please enter a valid email address.');
      return;
    }

    if (effectiveMode === 'setup') {
      const pwErr = validatePassword(password);
      if (pwErr) { setError(pwErr); return; }
      if (password !== confirmPassword) { setError('Passwords do not match.'); return; }
      setSubmitting(true);
      try {
        const res = await setupAdminAccount({ name, email, password, confirmPassword });
        if (!res.ok) { setError(res.error); return; }
        toast.success('Local demo admin initialized.');
        navigate('/admin/dashboard', { replace: true });
      } finally {
        setSubmitting(false);
      }
      return;
    }

    if (!password) { setError('Please enter your demo admin password.'); return; }
    setSubmitting(true);
    try {
      const res = await loginAdmin({ email, password });
      if (!res.ok) { setError(res.error); return; }
      toast.success('Signed in to Local Admin Demonstration.');
      navigate('/admin/dashboard', { replace: true });
    } finally {
      setSubmitting(false);
    }
  };

  const handleReset = () => {
    resetLocalAdmin();
    setMode('setup');
    setEmail('');
    setPassword('');
    setConfirmPassword('');
    setError('');
    toast.info('Local demo admin reset.');
  };

  return (
    <section className="auth-page">
      <div className="container auth-container">
        <div className="card auth-card">
          <div className="auth-card-head">
            <Link to="/" aria-label="SteroidSafe Home" style={{ display: 'inline-flex', marginBottom: 14 }}>
              <BrandLogo />
            </Link>
            <div style={{ display: 'flex', justifyContent: 'center', gap: 8, marginBottom: 12, flexWrap: 'wrap' }}>
              <span className="badge badge-danger"><ShieldCheck size={12} /> Local Admin Demo</span>
            </div>
            <h1>{effectiveMode === 'setup' ? 'Setup Local Demo Admin' : 'Admin Verification Login'}</h1>
            <p>
              {effectiveMode === 'setup'
                ? 'Initialize a browser-local demo admin (no hardcoded passwords).'
                : 'Sign in with your local demo admin credentials.'}
            </p>
          </div>

          <div className="disclaimer-banner warning" style={{ marginBottom: 20 }}>
            <ShieldAlert size={18} />
            <p>
              <strong>Demonstration Only:</strong> Frontend-only admin access is{' '}
              <strong>not secure</strong> and can only review registrations saved in this same
              browser — not from other devices or Google Forms.
            </p>
          </div>

          {error && (
            <div className="auth-error-banner" role="alert">
              <AlertCircle size={18} />
              <span>{error}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} noValidate>
            {effectiveMode === 'setup' && (
              <div className="form-group">
                <label className="form-label" htmlFor="admin-name">Display Name</label>
                <div className="input-icon-wrap">
                  <User size={18} className="input-icon-left" />
                  <input id="admin-name" className="form-control with-left-icon" value={name} onChange={(e) => setName(e.target.value)} />
                </div>
              </div>
            )}
            <div className="form-group">
              <label className="form-label" htmlFor="admin-email">Admin Email</label>
              <div className="input-icon-wrap">
                <Mail size={18} className="input-icon-left" />
                <input id="admin-email" type="email" className="form-control with-left-icon" placeholder="admin.demo@example.com" value={email} onChange={(e) => setEmail(e.target.value)} required />
              </div>
            </div>
            <div className="form-group">
              <label className="form-label" htmlFor="admin-password">Password</label>
              <div className="input-icon-wrap">
                <Lock size={18} className="input-icon-left" />
                <input id="admin-password" type={showPw ? 'text' : 'password'} className="form-control with-left-icon with-right-icon" placeholder="Min 8 chars with letter & number" value={password} onChange={(e) => setPassword(e.target.value)} required />
                <button type="button" className="input-icon-right" onClick={() => setShowPw((p) => !p)} aria-label="Toggle password">
                  {showPw ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>
            {effectiveMode === 'setup' && (
              <div className="form-group">
                <label className="form-label" htmlFor="admin-confirm">Confirm Password</label>
                <div className="input-icon-wrap">
                  <Lock size={18} className="input-icon-left" />
                  <input id="admin-confirm" type={showPw ? 'text' : 'password'} className="form-control with-left-icon" value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} required />
                </div>
              </div>
            )}
            <Button type="submit" variant="primary" size="lg" disabled={submitting} style={{ width: '100%' }}>
              {submitting ? 'Processing...' : effectiveMode === 'setup' ? 'Create Local Demo Admin' : 'Login as Demo Admin'}
              <ArrowRight size={17} />
            </Button>
          </form>

          {hasAdminAccount && (
            <div style={{ marginTop: 16, textAlign: 'center' }}>
              <button type="button" className="auth-link" onClick={handleReset} style={{ display: 'inline-flex', alignItems: 'center', gap: 5, fontSize: '0.82rem' }}>
                <RotateCcw size={13} /> Reset local demo admin
              </button>
            </div>
          )}

          <p className="auth-footer-text">
            Normal user? <Link to="/login" className="auth-link">User Login</Link>
          </p>
        </div>
      </div>
    </section>
  );
}
