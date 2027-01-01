import { useEffect, useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import {
  ArrowRight,
  Award,
  BookOpenCheck,
  CalendarDays,
  CheckCircle2,
  ClipboardCheck,
  ClipboardList,
  LogOut,
  MessageSquare,
  Settings,
  ShieldCheck,
  TrendingUp,
  User,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { STORAGE_KEYS, trackVisitedModule } from '../utils/storage';
import { fetchVerificationStatus } from '../api/userApi';
import { fetchQuizHistory } from '../api/quizApi';
import { fetchFitnessPlans } from '../api/fitnessApi';
import { fetchMyFeedback } from '../api/feedbackApi';
import { formatShortDate } from '../utils/quizUtils';
import StatCard from '../components/StatCard';
import ProgressBar from '../components/ProgressBar';
import Button from '../components/Button';

const AWARENESS_MODULES = [
  { slug: 'about', label: 'About Steroids', to: '/about' },
  { slug: 'health-risks', label: 'Health Risk Explorer', to: '/health-risks' },
  { slug: 'causes', label: 'Causes & Risk Factors', to: '/causes' },
  { slug: 'myth-fact', label: 'Myth vs Fact', to: '/myth-fact' },
  { slug: 'quiz', label: 'Awareness Quiz', to: '/quiz' },
  { slug: 'safe-fitness', label: 'Safe Fitness Planner', to: '/safe-fitness' },
  { slug: 'resources', label: 'Knowledge Centre', to: '/resources' },
  { slug: 'participate', label: 'Google Forms Hub', to: '/participate' },
];

const STATUS_BADGE = {
  PENDING: 'warning',
  APPROVED: 'success',
  REJECTED: 'danger',
};

export default function UserDashboard() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const [userProgress] = useLocalStorage(STORAGE_KEYS.USER_PROGRESS, { visitedModules: [] });
  const [verification, setVerification] = useState(null);
  const [quizHistory, setQuizHistory] = useState([]);
  const [plans, setPlans] = useState([]);
  const [feedbackList, setFeedbackList] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    trackVisitedModule('account');
    let active = true;
    (async () => {
      try {
        const [vStatus, qHist, fPlans, myFb] = await Promise.all([
          fetchVerificationStatus(),
          fetchQuizHistory(),
          fetchFitnessPlans(),
          fetchMyFeedback(),
        ]);
        if (!active) return;
        setVerification(vStatus);
        setQuizHistory(qHist);
        setPlans(fPlans);
        setFeedbackList(myFb);
      } catch {
        // Gracefully show whatever is available
      } finally {
        if (active) setLoading(false);
      }
    })();
    return () => { active = false; };
  }, []);

  const quizStats = useMemo(() => {
    const attempts = quizHistory.length;
    const avg =
      attempts > 0
        ? Math.round(quizHistory.reduce((sum, q) => sum + q.scorePercentage, 0) / attempts)
        : 0;
    const highest = attempts > 0 ? Math.max(...quizHistory.map((q) => q.scorePercentage)) : 0;
    return { attempts, avg, highest };
  }, [quizHistory]);

  const totalActivities = useMemo(
    () => plans.reduce((sum, p) => sum + (p.activities?.length || 0), 0),
    [plans]
  );

  const visitedSet = useMemo(
    () => new Set(userProgress?.visitedModules || []),
    [userProgress]
  );
  const completedModules = AWARENESS_MODULES.filter((m) => visitedSet.has(m.slug)).length;
  const learningPercent = Math.round((completedModules / AWARENESS_MODULES.length) * 100);

  const currentStatus = verification?.verificationStatus || user?.verificationStatus || 'PENDING';

  const handleLogout = async () => {
    await logout();
    toast.info('Logged out successfully.');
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
                User Dashboard
              </span>
              <h1>Welcome back, {user?.fullName}</h1>
              <p>
                Live account overview connected to Spring Boot &amp; MySQL — profile, verification
                status, quiz history, fitness plans, and feedback submissions.
              </p>
            </div>
            <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
              <Button to="/profile" variant="secondary" size="sm">
                <Settings size={15} aria-hidden="true" />
                Edit Profile
              </Button>
              <Button variant="danger-ghost" size="sm" onClick={handleLogout}>
                <LogOut size={15} aria-hidden="true" />
                Logout
              </Button>
            </div>
          </div>
        </div>
      </section>

      <section className="section section-alt">
        <div className="container">
          {loading && (
            <p style={{ color: 'var(--text-muted)', marginBottom: 16 }}>
              Loading your dashboard from server&hellip;
            </p>
          )}

          <div className="grid-4">
            <StatCard
              label="Quiz Attempts"
              value={quizStats.attempts}
              sub="Saved in MySQL"
              icon={ClipboardCheck}
            />
            <StatCard
              label="Average / Highest"
              value={quizStats.attempts > 0 ? `${quizStats.avg}%` : '—'}
              sub={quizStats.attempts > 0 ? `Best: ${quizStats.highest}%` : 'Take a quiz'}
              icon={TrendingUp}
            />
            <StatCard
              label="Awareness Progress"
              value={`${learningPercent}%`}
              sub={`${completedModules} of ${AWARENESS_MODULES.length} modules visited`}
              icon={BookOpenCheck}
            />
            <StatCard
              label="Fitness Activities"
              value={totalActivities}
              sub={`${plans.length} saved ${plans.length === 1 ? 'plan' : 'plans'}`}
              icon={CalendarDays}
            />
          </div>

          <div className="grid-2" style={{ marginTop: 28, alignItems: 'start' }}>
            {/* Profile Details */}
            <div className="card">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
                <h2 style={{ fontSize: '1.25rem' }}>Profile Details</h2>
                <span className={`badge badge-${STATUS_BADGE[currentStatus] || 'warning'}`}>
                  <ShieldCheck size={12} aria-hidden="true" />
                  {currentStatus}
                </span>
              </div>
              <div className="profile-meta-list">
                <div><span>Full Name</span><strong>{user?.fullName}</strong></div>
                <div><span>Email</span><strong>{user?.email}</strong></div>
                <div><span>Age Group</span><strong>{user?.ageGroup}</strong></div>
                <div><span>Occupation</span><strong>{user?.occupation}</strong></div>
                <div><span>City</span><strong>{user?.city}</strong></div>
                <div><span>Member Since</span><strong>{formatShortDate(user?.createdAt)}</strong></div>
              </div>

              {verification?.latestReviewNote && (
                <div className="disclaimer-banner mint" style={{ marginTop: 16 }}>
                  <CheckCircle2 size={17} aria-hidden="true" />
                  <p>
                    <strong>Admin Review Note:</strong> {verification.latestReviewNote}
                  </p>
                </div>
              )}

              <div style={{ marginTop: 18, display: 'flex', gap: 10, flexWrap: 'wrap' }}>
                <Button to="/profile" variant="primary" size="sm">
                  Edit Profile
                  <ArrowRight size={15} />
                </Button>
                <Button to="/participate" variant="secondary" size="sm">
                  <ClipboardList size={15} />
                  Google Forms Hub
                </Button>
              </div>
            </div>

            {/* Awareness Progress */}
            <div className="card">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
                <h2 style={{ fontSize: '1.25rem' }}>Awareness Learning Progress</h2>
                <span className="badge badge-success">{learningPercent}%</span>
              </div>
              <ProgressBar value={learningPercent} label="Learning progress" />
              <div className="module-progress-grid">
                {AWARENESS_MODULES.map((mod) => (
                  <Link
                    key={mod.slug}
                    to={mod.to}
                    className={`module-progress-chip${visitedSet.has(mod.slug) ? ' done' : ''}`}
                  >
                    <CheckCircle2 size={15} aria-hidden="true" />
                    <span>{mod.label}</span>
                  </Link>
                ))}
              </div>
            </div>
          </div>

          {/* Quiz History */}
          <div className="card" style={{ marginTop: 28 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16, flexWrap: 'wrap', gap: 10 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <Award size={20} style={{ color: 'var(--color-emerald)' }} />
                <h2 style={{ fontSize: '1.25rem' }}>Quiz History</h2>
              </div>
              <Button to="/quiz" variant="emerald" size="sm">Take Awareness Quiz</Button>
            </div>
            {quizHistory.length === 0 ? (
              <p style={{ color: 'var(--text-muted)' }}>No quiz results saved yet.</p>
            ) : (
              <div className="comparison-table-wrap">
                <table className="comparison-table">
                  <thead>
                    <tr>
                      <th>Date</th>
                      <th>Level</th>
                      <th>Score</th>
                      <th>Percentage</th>
                    </tr>
                  </thead>
                  <tbody>
                    {quizHistory.map((q) => (
                      <tr key={q.id}>
                        <td>{formatShortDate(q.completedAt)}</td>
                        <td><span className="badge badge-mint">{q.quizLevel}</span></td>
                        <td>{q.correctAnswers} / {q.totalQuestions}</td>
                        <td><strong>{q.scorePercentage}%</strong></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>

          {/* Fitness Plans & Feedback History */}
          <div className="grid-2" style={{ marginTop: 28, alignItems: 'start' }}>
            <div className="card">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
                <h2 style={{ fontSize: '1.2rem' }}>Saved Fitness Plans</h2>
                <Button to="/safe-fitness" variant="secondary" size="sm">Manage Plans</Button>
              </div>
              {plans.length === 0 ? (
                <p style={{ color: 'var(--text-muted)' }}>No saved fitness plans yet.</p>
              ) : (
                plans.map((p) => (
                  <div key={p.id} className="risk-effect-item" style={{ marginBottom: 10 }}>
                    <strong>{p.planName}</strong>
                    <p>{p.activities?.length || 0} activities scheduled</p>
                  </div>
                ))
              )}
            </div>

            <div className="card">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <MessageSquare size={18} style={{ color: 'var(--color-emerald)' }} />
                  <h2 style={{ fontSize: '1.2rem' }}>My Feedback History</h2>
                </div>
                <Button to="/feedback" variant="secondary" size="sm">Submit Feedback</Button>
              </div>
              {feedbackList.length === 0 ? (
                <p style={{ color: 'var(--text-muted)' }}>No feedback submitted from this account yet.</p>
              ) : (
                feedbackList.map((f) => (
                  <div key={f.id} className="risk-effect-item" style={{ marginBottom: 10 }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
                      <span className="badge badge-mint">{f.category}</span>
                      <strong>{f.rating} / 5</strong>
                    </div>
                    <p>{f.message}</p>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
