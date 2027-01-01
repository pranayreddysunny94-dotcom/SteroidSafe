import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import {
  AlertCircle,
  ArrowLeft,
  CheckCircle2,
  Info,
  LogOut,
  Save,
  User,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { updateUserProfile } from '../api/userApi';
import { extractApiError } from '../api/apiClient';
import { AGE_GROUPS, OCCUPATIONS } from '../utils/registrationUtils';
import { formatShortDate } from '../utils/quizUtils';
import Button from '../components/Button';

export default function Profile() {
  const { user, setUser, logout } = useAuth();
  const navigate = useNavigate();

  const [fullName, setFullName] = useState(user?.fullName || '');
  const [ageGroup, setAgeGroup] = useState(user?.ageGroup || '18–24');
  const [occupation, setOccupation] = useState(user?.occupation || 'Student');
  const [city, setCity] = useState(user?.city || '');
  const [error, setError] = useState('');
  const [saved, setSaved] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (user) {
      setFullName(user.fullName || '');
      setAgeGroup(user.ageGroup || '18–24');
      setOccupation(user.occupation || 'Student');
      setCity(user.city || '');
    }
  }, [user]);

  const handleSaveProfile = async (e) => {
    e.preventDefault();
    setError('');
    setSaved(false);

    if (fullName.trim().length < 2) {
      setError('Full name must be at least 2 characters.');
      return;
    }
    if (!city.trim()) {
      setError('City is required.');
      return;
    }

    setSubmitting(true);
    try {
      const updated = await updateUserProfile({
        fullName: fullName.trim(),
        ageGroup,
        occupation,
        city: city.trim(),
      });
      setUser(updated);
      setSaved(true);
      toast.success('Profile updated in MySQL database.');
    } catch (err) {
      setError(extractApiError(err, 'Failed to update profile.'));
    } finally {
      setSubmitting(false);
    }
  };

  const handleLogout = async () => {
    await logout();
    toast.info('Logged out successfully.');
    navigate('/login', { replace: true });
  };

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <Link
            to="/account"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 7,
              fontSize: '0.88rem',
              fontWeight: 600,
              color: 'var(--color-emerald)',
              marginBottom: 14,
            }}
          >
            <ArrowLeft size={16} aria-hidden="true" />
            Back to User Dashboard
          </Link>
          <div className="page-hero-inner">
            <span className="eyebrow">
              <User size={14} aria-hidden="true" />
              Profile Management
            </span>
            <h1>Account &amp; Profile Settings</h1>
            <p>
              Update your permitted profile fields saved in MySQL. Role and verification status
              can only be changed by an authorized administrator.
            </p>
          </div>
        </div>
      </section>

      <section className="section section-alt">
        <div className="container" style={{ maxWidth: 680 }}>
          <div className="card">
            <h2 style={{ fontSize: '1.28rem', marginBottom: 18 }}>Profile Details</h2>

            {error && (
              <div className="auth-error-banner" role="alert">
                <AlertCircle size={18} aria-hidden="true" />
                <span>{error}</span>
              </div>
            )}

            {saved && (
              <div className="disclaimer-banner mint" style={{ marginBottom: 16, padding: '12px 14px' }}>
                <CheckCircle2 size={17} aria-hidden="true" />
                <p>Profile saved successfully.</p>
              </div>
            )}

            <form onSubmit={handleSaveProfile} noValidate>
              <div className="form-group">
                <label className="form-label" htmlFor="prof-name">
                  Full Name *
                </label>
                <input
                  id="prof-name"
                  type="text"
                  className="form-control"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  maxLength={100}
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="prof-email">
                  Email Address
                </label>
                <input
                  id="prof-email"
                  type="email"
                  className="form-control"
                  value={user?.email || ''}
                  disabled
                  readOnly
                />
                <span className="form-hint">
                  Member since {formatShortDate(user?.createdAt)} &bull; Role: {user?.role} &bull; Status: {user?.verificationStatus}
                </span>
              </div>

              <div className="grid-2" style={{ gap: 14 }}>
                <div className="form-group">
                  <label className="form-label" htmlFor="prof-age">
                    Age Group *
                  </label>
                  <select
                    id="prof-age"
                    className="form-control"
                    value={ageGroup}
                    onChange={(e) => setAgeGroup(e.target.value)}
                  >
                    {AGE_GROUPS.map((g) => (
                      <option key={g} value={g}>{g}</option>
                    ))}
                  </select>
                </div>

                <div className="form-group">
                  <label className="form-label" htmlFor="prof-occ">
                    Occupation *
                  </label>
                  <select
                    id="prof-occ"
                    className="form-control"
                    value={occupation}
                    onChange={(e) => setOccupation(e.target.value)}
                  >
                    {OCCUPATIONS.map((o) => (
                      <option key={o} value={o}>{o}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="prof-city">
                  City *
                </label>
                <input
                  id="prof-city"
                  type="text"
                  className="form-control"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  maxLength={80}
                  required
                />
              </div>

              <div className="disclaimer-banner" style={{ marginBottom: 18 }}>
                <Info size={18} aria-hidden="true" />
                <p>
                  Passwords are hashed using BCrypt on the server and are never returned by any API
                  endpoint.
                </p>
              </div>

              <Button type="submit" variant="primary" disabled={submitting} style={{ width: '100%' }}>
                <Save size={16} aria-hidden="true" />
                {submitting ? 'Saving...' : 'Save Profile Changes'}
              </Button>
            </form>

            <div style={{ marginTop: 22, paddingTop: 18, borderTop: '1px solid var(--border-subtle)' }}>
              <Button variant="danger-ghost" onClick={handleLogout} style={{ width: '100%' }}>
                <LogOut size={16} aria-hidden="true" />
                Logout
              </Button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
