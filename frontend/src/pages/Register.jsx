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
  MapPin,
  ShieldAlert,
  User,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import {
  EMAIL_REGEX,
  evaluatePasswordStrength,
  validatePassword,
} from '../utils/authUtils';
import { AGE_GROUPS, OCCUPATIONS } from '../utils/registrationUtils';
import Button from '../components/Button';
import BrandLogo from '../components/BrandLogo';

export default function Register() {
  const { isAuthenticated, register } = useAuth();
  const navigate = useNavigate();

  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [ageGroup, setAgeGroup] = useState('18–24');
  const [occupation, setOccupation] = useState('Student');
  const [city, setCity] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [acceptedTerms, setAcceptedTerms] = useState(false);
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  if (isAuthenticated) {
    return <Navigate to="/account" replace />;
  }

  const strength = evaluatePasswordStrength(password);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (fullName.trim().length < 2) {
      setError('Full name must be at least 2 characters.');
      return;
    }
    if (!EMAIL_REGEX.test(email.trim().toLowerCase())) {
      setError('Please enter a valid email address.');
      return;
    }
    const pwErr = validatePassword(password);
    if (pwErr) {
      setError(pwErr);
      return;
    }
    if (password !== confirmPassword) {
      setError('Passwords do not match.');
      return;
    }
    if (!city.trim()) {
      setError('Please enter your city.');
      return;
    }
    if (!acceptedTerms) {
      setError('Please confirm the demo privacy notice to continue.');
      return;
    }

    setSubmitting(true);
    try {
      const result = await register({
        fullName: fullName.trim(),
        email: email.trim(),
        password,
        confirmPassword,
        ageGroup,
        occupation,
        city: city.trim(),
      });
      if (!result.ok) {
        setError(result.error);
        return;
      }
      toast.success(`Demo account created! Welcome, ${result.user.fullName}.`);
      navigate('/account', { replace: true });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="auth-page">
      <div className="container auth-container">
        <div className="card auth-card" style={{ maxWidth: 540 }}>
          <div className="auth-card-head">
            <Link to="/" aria-label="SteroidSafe Home" style={{ display: 'inline-flex', marginBottom: 14 }}>
              <BrandLogo />
            </Link>
            <span className="badge badge-warning" style={{ marginBottom: 12 }}>
              Frontend-Only Demo Registration
            </span>
            <h1>Create a demo account</h1>
            <p>
              Saved locally in this browser for academic demonstration (separate from Google Forms).
            </p>
          </div>

          <div className="disclaimer-banner warning" style={{ marginBottom: 20 }}>
            <ShieldAlert size={18} aria-hidden="true" />
            <p>
              <strong>Not real secure accounts:</strong> No backend or database is used. Passwords
              are salted SHA-256 hashes (never plain text). Do not reuse real passwords or submit
              sensitive medical details.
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
              <label className="form-label" htmlFor="reg-name">Full Name *</label>
              <div className="input-icon-wrap">
                <User size={18} className="input-icon-left" aria-hidden="true" />
                <input
                  id="reg-name"
                  type="text"
                  className="form-control with-left-icon"
                  placeholder="Alex Jordan"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  maxLength={100}
                  required
                />
              </div>
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="reg-email">Email Address *</label>
              <div className="input-icon-wrap">
                <Mail size={18} className="input-icon-left" aria-hidden="true" />
                <input
                  id="reg-email"
                  type="email"
                  className="form-control with-left-icon"
                  placeholder="you@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>
            </div>

            <div className="grid-2" style={{ gap: 14 }}>
              <div className="form-group">
                <label className="form-label" htmlFor="reg-age">Age Group *</label>
                <select id="reg-age" className="form-control" value={ageGroup} onChange={(e) => setAgeGroup(e.target.value)}>
                  {AGE_GROUPS.map((g) => <option key={g} value={g}>{g}</option>)}
                </select>
              </div>
              <div className="form-group">
                <label className="form-label" htmlFor="reg-occ">Occupation *</label>
                <select id="reg-occ" className="form-control" value={occupation} onChange={(e) => setOccupation(e.target.value)}>
                  {OCCUPATIONS.map((o) => <option key={o} value={o}>{o}</option>)}
                </select>
              </div>
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="reg-city">City *</label>
              <div className="input-icon-wrap">
                <MapPin size={18} className="input-icon-left" aria-hidden="true" />
                <input
                  id="reg-city"
                  type="text"
                  className="form-control with-left-icon"
                  placeholder="e.g., Hyderabad"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  maxLength={80}
                  required
                />
              </div>
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="reg-password">Password *</label>
              <div className="input-icon-wrap">
                <Lock size={18} className="input-icon-left" aria-hidden="true" />
                <input
                  id="reg-password"
                  type={showPassword ? 'text' : 'password'}
                  className="form-control with-left-icon with-right-icon"
                  placeholder="Min 8 chars with letter & number"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
                <button type="button" className="input-icon-right" onClick={() => setShowPassword((prev) => !prev)} aria-label="Toggle password">
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
              {password && (
                <div className="pw-strength">
                  <div className="pw-strength-track">
                    <div className={`pw-strength-fill tone-${strength.tone}`} style={{ width: `${strength.score}%` }} />
                  </div>
                  <span className={`pw-strength-label tone-${strength.tone}`}>{strength.label}</span>
                </div>
              )}
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="reg-confirm">Confirm Password *</label>
              <div className="input-icon-wrap">
                <Lock size={18} className="input-icon-left" aria-hidden="true" />
                <input
                  id="reg-confirm"
                  type={showConfirm ? 'text' : 'password'}
                  className="form-control with-left-icon with-right-icon"
                  placeholder="Re-enter password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  required
                />
                <button type="button" className="input-icon-right" onClick={() => setShowConfirm((prev) => !prev)} aria-label="Toggle confirm password">
                  {showConfirm ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            <label className="auth-checkbox" style={{ marginBottom: 18 }}>
              <input type="checkbox" checked={acceptedTerms} onChange={(e) => setAcceptedTerms(e.target.checked)} />
              <span>
                I understand this is a browser-local demonstration only and will not use a real
                password or submit sensitive medical details.
              </span>
            </label>

            <Button type="submit" variant="primary" size="lg" disabled={submitting} style={{ width: '100%' }}>
              {submitting ? 'Creating Account...' : 'Create Demo Account'}
              <ArrowRight size={17} />
            </Button>
          </form>

          <p className="auth-footer-text">
            Already have a demo account?{' '}
            <Link to="/login" className="auth-link">Sign in</Link>
          </p>
        </div>
      </div>
    </section>
  );
}
