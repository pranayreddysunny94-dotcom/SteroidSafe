import { useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import {
  ArrowRight,
  Award,
  CheckCircle2,
  ClipboardList,
  LogOut,
  Settings,
  ShieldAlert,
  ShieldCheck,
  User,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { STORAGE_KEYS } from '../utils/storage';
import { REGISTRATION_STATUS } from '../utils/registrationUtils';
import { formatShortDate } from '../utils/quizUtils';
import StatCard from '../components/StatCard';
import Button from '../components/Button';

const STATUS_BADGE = {
  [REGISTRATION_STATUS.PENDING]: 'warning',
  [REGISTRATION_STATUS.APPROVED]: 'success',
  [REGISTRATION_STATUS.REJECTED]: 'danger',
};

export default function UserDashboard() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const [quizHistory] = useLocalStorage(STORAGE_KEYS.QUIZ_HISTORY, []);
  const [registrations] = useLocalStorage(STORAGE_KEYS.REGISTRATIONS, []);

  const userReg = useMemo(() => {
    const list = Array.isArray(registrations) ? registrations : [];
    return list.find((r) => r.userId === user?.id || r.email === user?.email) || null;
  }, [registrations, user]);

  const historyList = Array.isArray(quizHistory) ? quizHistory : [];
  const attempts = historyList.length;
  const bestScore =
    attempts > 0
      ? Math.max(...historyList.map((q) => q.scorePercentage ?? q.percentage ?? 0))
      : null;

  const currentStatus = userReg?.status || REGISTRATION_STATUS.PENDING;

  const handleLogout = () => {
    logout();
    toast.info('Logged out of local demo session.');
    navigate('/login', { replace: true });
  };

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: 16 }}>
            <div className="page-hero-inner">
              <span className="eyebrow">
                <User size={14} aria-hidden="true" />
                Module 5 • Local Demo Dashboard
              </span>
              <h1>Welcome, {user?.fullName || user?.name}</h1>
              <p>View your demo profile, local verification status, and quiz history in this browser.</p>
            </div>
            <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
              <Button to="/profile" variant="secondary" size="sm">
                <Settings size={15} />
                Edit Profile
              </Button>
              <Button variant="danger-ghost" size="sm" onClick={handleLogout}>
                <LogOut size={15} />
                Logout
              </Button>
            </div>
          </div>
        </div>
      </section>

      <section className="section section-alt">
        <div className="container">
          <div className="disclaimer-banner warning" style={{ marginBottom: 24 }}>
            <ShieldAlert size={19} />
            <p>
              <strong>Frontend-Only Demo:</strong> This account, verification status, and quiz
              history are stored exclusively in this browser&rsquo;s <code>LocalStorage</code> — not
              on a backend server.
            </p>
          </div>

          <div className="grid-3">
            <StatCard
              label="Verification Status"
              value={currentStatus}
              sub={userReg?.registrationId || 'Local demo record'}
              icon={ShieldCheck}
            />
            <StatCard label="Quiz Attempts" value={attempts} sub="This browser" icon={Award} />
            <StatCard
              label="Highest Score"
              value={bestScore !== null ? `${bestScore}%` : '—'}
              sub={attempts > 0 ? 'From local history' : 'Take the 10-question quiz'}
              icon={CheckCircle2}
            />
          </div>

          <div className="grid-2" style={{ marginTop: 26, alignItems: 'start' }}>
            <div className="card">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
                <h2 style={{ fontSize: '1.25rem' }}>Account Details</h2>
                <span className={`badge badge-${STATUS_BADGE[currentStatus] || 'warning'}`}>
                  {currentStatus}
                </span>
              </div>
              <div className="profile-meta-list">
                <div><span>Full Name</span><strong>{user?.fullName || user?.name}</strong></div>
                <div><span>Email</span><strong>{user?.email}</strong></div>
                <div><span>Age Group</span><strong>{user?.ageGroup || 'Not specified'}</strong></div>
                <div><span>Occupation</span><strong>{user?.occupation || 'Not specified'}</strong></div>
                <div><span>City</span><strong>{user?.city || 'Not specified'}</strong></div>
                <div><span>Created</span><strong>{formatShortDate(user?.createdAt)}</strong></div>
              </div>

              {userReg?.reviewNote && (
                <div className="disclaimer-banner mint" style={{ marginTop: 16 }}>
                  <CheckCircle2 size={17} />
                  <p>
                    <strong>Local Demo Review Note:</strong> {userReg.reviewNote}
                  </p>
                </div>
              )}

              <div style={{ marginTop: 18, display: 'flex', gap: 10, flexWrap: 'wrap' }}>
                <Button to="/profile" variant="primary" size="sm">
                  Edit Profile <ArrowRight size={15} />
                </Button>
                <Button to="/participate" variant="secondary" size="sm">
                  <ClipboardList size={15} />
                  Google Forms
                </Button>
              </div>
            </div>

            <div className="card">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16, flexWrap: 'wrap', gap: 8 }}>
                <h2 style={{ fontSize: '1.25rem' }}>Quiz History</h2>
                <Button to="/quiz" variant="emerald" size="sm">Take Quiz</Button>
              </div>

              {historyList.length === 0 ? (
                <p style={{ color: 'var(--text-muted)' }}>No quiz attempts saved in this browser yet.</p>
              ) : (
                <div className="comparison-table-wrap">
                  <table className="comparison-table">
                    <thead>
                      <tr>
                        <th>Date</th>
                        <th>Correct</th>
                        <th>Total</th>
                        <th>Score %</th>
                      </tr>
                    </thead>
                    <tbody>
                      {historyList.slice(0, 8).map((q) => (
                        <tr key={q.id}>
                          <td>{formatShortDate(q.completedAt)}</td>
                          <td>{q.correctAnswers ?? q.correct}</td>
                          <td>{q.totalQuestions ?? q.total}</td>
                          <td><strong>{q.scorePercentage ?? q.percentage}%</strong></td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
