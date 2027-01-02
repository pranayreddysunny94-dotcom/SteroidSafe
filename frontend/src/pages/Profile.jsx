import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import { AlertCircle, ArrowLeft, CheckCircle2, LogOut, Save, ShieldAlert, User } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { AGE_GROUPS, OCCUPATIONS, updateUserRegistrationDetails } from '../utils/registrationUtils';
import { formatShortDate } from '../utils/quizUtils';
import Button from '../components/Button';

export default function Profile() {
  const { user, updateProfile, logout } = useAuth();
  const navigate = useNavigate();

  const [fullName, setFullName] = useState(user?.fullName || user?.name || '');
  const [ageGroup, setAgeGroup] = useState(user?.ageGroup || '18–24');
  const [occupation, setOccupation] = useState(user?.occupation || 'Student');
  const [city, setCity] = useState(user?.city || '');
  const [error, setError] = useState('');
  const [saved, setSaved] = useState(false);

  const handleSave = (e) => {
    e.preventDefault();
    setError('');
    setSaved(false);
    const res = updateProfile({ fullName, ageGroup, occupation, city });
    if (!res.ok) {
      setError(res.error);
      return;
    }
    updateUserRegistrationDetails(user.id, user.email, {
      fullName: fullName.trim(),
      ageGroup,
      occupation,
      city: city.trim() || 'Not specified',
    });
    setSaved(true);
    toast.success('Demo profile updated locally.');
  };

  const handleLogout = () => {
    logout();
    toast.info('Logged out of local demo session.');
    navigate('/login', { replace: true });
  };

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <Link to="/account" style={{ display: 'inline-flex', alignItems: 'center', gap: 7, fontSize: '0.88rem', fontWeight: 600, color: 'var(--color-emerald)', marginBottom: 14 }}>
            <ArrowLeft size={16} /> Back to Dashboard
          </Link>
          <div className="page-hero-inner">
            <span className="eyebrow"><User size={14} /> Profile Demo</span>
            <h1>Edit Demo Profile</h1>
            <p>Changes stay strictly inside this browser&rsquo;s LocalStorage.</p>
          </div>
        </div>
      </section>

      <section className="section section-alt">
        <div className="container" style={{ maxWidth: 680 }}>
          <div className="disclaimer-banner warning" style={{ marginBottom: 22 }}>
            <ShieldAlert size={19} />
            <p>Frontend-only demonstration — profile details are not synced across devices.</p>
          </div>

          <div className="card">
            {error && (
              <div className="auth-error-banner" role="alert">
                <AlertCircle size={18} />
                <span>{error}</span>
              </div>
            )}
            {saved && (
              <div className="disclaimer-banner mint" style={{ marginBottom: 16 }}>
                <CheckCircle2 size={17} />
                <p>Profile saved locally.</p>
              </div>
            )}
            <form onSubmit={handleSave}>
              <div className="form-group">
                <label className="form-label" htmlFor="prof-name">Full Name *</label>
                <input id="prof-name" className="form-control" value={fullName} onChange={(e) => setFullName(e.target.value)} maxLength={100} required />
              </div>
              <div className="form-group">
                <label className="form-label" htmlFor="prof-email">Email</label>
                <input id="prof-email" className="form-control" value={user?.email || ''} disabled readOnly />
                <span className="form-hint">Created {formatShortDate(user?.createdAt)}</span>
              </div>
              <div className="grid-2" style={{ gap: 14 }}>
                <div className="form-group">
                  <label className="form-label" htmlFor="prof-age">Age Group</label>
                  <select id="prof-age" className="form-control" value={ageGroup} onChange={(e) => setAgeGroup(e.target.value)}>
                    {AGE_GROUPS.map((g) => <option key={g} value={g}>{g}</option>)}
                  </select>
                </div>
                <div className="form-group">
                  <label className="form-label" htmlFor="prof-occ">Occupation</label>
                  <select id="prof-occ" className="form-control" value={occupation} onChange={(e) => setOccupation(e.target.value)}>
                    {OCCUPATIONS.map((o) => <option key={o} value={o}>{o}</option>)}
                  </select>
                </div>
              </div>
              <div className="form-group">
                <label className="form-label" htmlFor="prof-city">City</label>
                <input id="prof-city" className="form-control" value={city} onChange={(e) => setCity(e.target.value)} maxLength={80} />
              </div>
              <Button type="submit" variant="primary" style={{ width: '100%' }}>
                <Save size={16} /> Save Profile Locally
              </Button>
            </form>
            <div style={{ marginTop: 22, paddingTop: 18, borderTop: '1px solid var(--border-subtle)' }}>
              <Button variant="danger-ghost" onClick={handleLogout} style={{ width: '100%' }}>
                <LogOut size={16} /> Logout
              </Button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
