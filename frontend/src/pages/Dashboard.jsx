import { useEffect, useMemo, useState } from 'react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Legend,
  Line,
  LineChart,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import {
  Award,
  BarChart3,
  CheckCircle2,
  ClipboardCheck,
  Info,
  LogIn,
  MessageSquare,
  Star,
  TrendingUp,
} from 'lucide-react';
import StatCard from '../components/StatCard';
import Button from '../components/Button';
import { useAuth } from '../context/AuthContext';
import { fetchQuizHistory } from '../api/quizApi';
import { fetchMyFeedback } from '../api/feedbackApi';
import { trackVisitedModule } from '../utils/storage';
import { formatShortDate, getWeekdayBucket } from '../utils/quizUtils';

const PIE_COLORS = ['#059669', '#DC2626'];
const CAT_COLORS = ['#0F3D2E', '#059669', '#10B981', '#2563EB', '#D97706'];
const WEEKDAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

export default function Dashboard() {
  const { user, isAuthenticated, isAdmin } = useAuth();
  const [quizHistory, setQuizHistory] = useState([]);
  const [feedbackList, setFeedbackList] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    trackVisitedModule('dashboard');
  }, []);

  useEffect(() => {
    if (!isAuthenticated) {
      setQuizHistory([]);
      setFeedbackList([]);
      return;
    }
    let active = true;
    setLoading(true);
    (async () => {
      try {
        const [qHist, fbList] = await Promise.all([
          fetchQuizHistory(),
          fetchMyFeedback(),
        ]);
        if (!active) return;
        setQuizHistory(qHist);
        setFeedbackList(fbList);
      } catch {
        // Keep empty states gracefully on API error
      } finally {
        if (active) setLoading(false);
      }
    })();
    return () => { active = false; };
  }, [isAuthenticated]);

  const metrics = useMemo(() => {
    const totalAttempts = quizHistory.length;
    const avgScore =
      totalAttempts > 0
        ? Math.round(quizHistory.reduce((acc, q) => acc + q.scorePercentage, 0) / totalAttempts)
        : 0;
    const highestScore =
      totalAttempts > 0 ? Math.max(...quizHistory.map((q) => q.scorePercentage)) : 0;
    const completedLevels = new Set(quizHistory.map((q) => q.quizLevel)).size;

    const totalCorrect = quizHistory.reduce((acc, q) => acc + q.correctAnswers, 0);
    const totalQuestions = quizHistory.reduce((acc, q) => acc + q.totalQuestions, 0);
    const totalIncorrect = Math.max(0, totalQuestions - totalCorrect);

    const totalFeedback = feedbackList.length;
    const avgRating =
      totalFeedback > 0
        ? (
            feedbackList.reduce((acc, f) => acc + Number(f.rating || 0), 0) / totalFeedback
          ).toFixed(1)
        : '—';

    return {
      totalAttempts,
      avgScore,
      highestScore,
      completedLevels,
      totalCorrect,
      totalIncorrect,
      totalFeedback,
      avgRating,
    };
  }, [quizHistory, feedbackList]);

  const chronologicalAttempts = useMemo(() => {
    return [...quizHistory]
      .reverse()
      .map((item, idx) => ({
        label: `#${idx + 1} (${String(item.quizLevel || '').slice(0, 3)})`,
        score: item.scorePercentage,
        date: formatShortDate(item.completedAt),
      }));
  }, [quizHistory]);

  const weeklyActivity = useMemo(() => {
    const counts = Object.fromEntries(WEEKDAYS.map((d) => [d, 0]));
    quizHistory.forEach((item) => {
      const bucket = getWeekdayBucket(item.completedAt);
      counts[bucket] = (counts[bucket] || 0) + 1;
    });
    return WEEKDAYS.map((day) => ({ day, attempts: counts[day] }));
  }, [quizHistory]);

  const answerDistribution = useMemo(() => {
    if (metrics.totalCorrect + metrics.totalIncorrect === 0) return [];
    return [
      { name: 'Correct Answers', value: metrics.totalCorrect },
      { name: 'Incorrect Answers', value: metrics.totalIncorrect },
    ];
  }, [metrics.totalCorrect, metrics.totalIncorrect]);

  const feedbackByCategory = useMemo(() => {
    const map = {};
    feedbackList.forEach((entry) => {
      const cat = entry.category || 'Suggestions';
      map[cat] = (map[cat] || 0) + 1;
    });
    return Object.entries(map).map(([name, value]) => ({ name, value }));
  }, [feedbackList]);

  const hasQuizData = quizHistory.length > 0;
  const hasFeedbackData = feedbackList.length > 0;

  return (
    <>
      <section className="page-hero">
        <div className="container page-hero-inner">
          <span className="eyebrow">
            <BarChart3 size={14} aria-hidden="true" />
            Live MySQL Analytics
          </span>
          <h1>Awareness Dashboard</h1>
          <p>
            Track your real quiz performance, score trends, weekly activity, and feedback history
            loaded directly from Spring Boot + MySQL.
          </p>
        </div>
      </section>

      <section className="section section-alt">
        <div className="container">
          {!isAuthenticated ? (
            <div className="empty-state">
              <div className="empty-state-icon">
                <LogIn size={26} aria-hidden="true" />
              </div>
              <h3>Sign in to view your live dashboard</h3>
              <p>
                Quiz results and feedback history are stored securely per account in MySQL. Log in
                to load your personal analytics and charts.
              </p>
              <div style={{ display: 'flex', justifyContent: 'center', gap: 12, flexWrap: 'wrap' }}>
                <Button to="/login" variant="primary">Login</Button>
                <Button to="/register" variant="secondary">Create Account</Button>
              </div>
            </div>
          ) : (
            <>
              <div className="disclaimer-banner mint" style={{ marginBottom: 24, justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap' }}>
                <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
                  <Info size={19} aria-hidden="true" />
                  <p>
                    <strong>Live Database View:</strong> Showing MySQL activity for{' '}
                    <strong>{user?.fullName}</strong> ({user?.email}).
                  </p>
                </div>
                {isAdmin && (
                  <Button to="/admin/dashboard" variant="primary" size="sm">
                    Open Admin Dashboard
                  </Button>
                )}
              </div>

              {loading && (
                <p style={{ color: 'var(--text-muted)', marginBottom: 16 }}>
                  Fetching analytics from backend&hellip;
                </p>
              )}

              <div className="grid-4">
                <StatCard
                  label="Total Quiz Attempts"
                  value={metrics.totalAttempts}
                  sub={hasQuizData ? 'Saved in MySQL' : 'Take a quiz to begin'}
                  icon={ClipboardCheck}
                />
                <StatCard
                  label="Average Quiz Score"
                  value={hasQuizData ? `${metrics.avgScore}%` : '—'}
                  sub={hasQuizData ? 'Across all attempts' : 'No attempts yet'}
                  icon={TrendingUp}
                />
                <StatCard
                  label="Highest Quiz Score"
                  value={hasQuizData ? `${metrics.highestScore}%` : '—'}
                  sub={hasQuizData ? `${metrics.completedLevels} / 3 levels tried` : 'No attempts yet'}
                  icon={Award}
                />
                <StatCard
                  label="My Feedback Entries"
                  value={metrics.totalFeedback}
                  sub={hasFeedbackData ? `Avg rating: ${metrics.avgRating} / 5` : 'No feedback yet'}
                  icon={MessageSquare}
                />
              </div>

              {!hasQuizData ? (
                <div className="empty-state" style={{ marginTop: 28 }}>
                  <div className="empty-state-icon"><BarChart3 size={26} /></div>
                  <h3>No quiz activity yet</h3>
                  <p>
                    Complete an Awareness Quiz to unlock your score comparison bar chart, trend
                    line, weekly activity chart, and answer distribution donut.
                  </p>
                  <Button to="/quiz" variant="primary">Take the Awareness Quiz</Button>
                </div>
              ) : (
                <div className="charts-grid">
                  <div className="chart-card">
                    <div className="chart-card-head">
                      <h3>Quiz Scores by Attempt (%)</h3>
                      <span className="badge badge-mint">Bar Chart</span>
                    </div>
                    <div className="chart-box">
                      <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={chronologicalAttempts}>
                          <CartesianGrid strokeDasharray="3 3" stroke="var(--border-subtle)" />
                          <XAxis dataKey="label" stroke="var(--text-muted)" fontSize={12} />
                          <YAxis domain={[0, 100]} stroke="var(--text-muted)" fontSize={12} />
                          <Tooltip />
                          <Bar dataKey="score" name="Score %" fill="#059669" radius={[8, 8, 0, 0]} />
                        </BarChart>
                      </ResponsiveContainer>
                    </div>
                  </div>

                  <div className="chart-card">
                    <div className="chart-card-head">
                      <h3>Score Trend Over Attempts</h3>
                      <span className="badge badge-info">Line Chart</span>
                    </div>
                    <div className="chart-box">
                      <ResponsiveContainer width="100%" height="100%">
                        <LineChart data={chronologicalAttempts}>
                          <CartesianGrid strokeDasharray="3 3" stroke="var(--border-subtle)" />
                          <XAxis dataKey="label" stroke="var(--text-muted)" fontSize={12} />
                          <YAxis domain={[0, 100]} stroke="var(--text-muted)" fontSize={12} />
                          <Tooltip />
                          <Line type="monotone" dataKey="score" name="Score %" stroke="#0F3D2E" strokeWidth={3} dot={{ r: 5, fill: '#10B981' }} />
                        </LineChart>
                      </ResponsiveContainer>
                    </div>
                  </div>

                  <div className="chart-card">
                    <div className="chart-card-head">
                      <h3>Answer Distribution</h3>
                      <span className="badge badge-success">
                        <CheckCircle2 size={12} />
                        {metrics.totalCorrect} / {metrics.totalCorrect + metrics.totalIncorrect}
                      </span>
                    </div>
                    <div className="chart-box">
                      <ResponsiveContainer width="100%" height="100%">
                        <PieChart>
                          <Pie data={answerDistribution} dataKey="value" nameKey="name" cx="50%" cy="50%" innerRadius={62} outerRadius={95} paddingAngle={4}>
                            {answerDistribution.map((entry, idx) => (
                              <Cell key={entry.name} fill={PIE_COLORS[idx % PIE_COLORS.length]} />
                            ))}
                          </Pie>
                          <Tooltip />
                          <Legend />
                        </PieChart>
                      </ResponsiveContainer>
                    </div>
                  </div>

                  <div className="chart-card">
                    <div className="chart-card-head">
                      <h3>Weekly Quiz Activity</h3>
                      <span className="badge badge-mint">Attempts / Day</span>
                    </div>
                    <div className="chart-box">
                      <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={weeklyActivity}>
                          <CartesianGrid strokeDasharray="3 3" stroke="var(--border-subtle)" />
                          <XAxis dataKey="day" stroke="var(--text-muted)" fontSize={12} />
                          <YAxis allowDecimals={false} stroke="var(--text-muted)" fontSize={12} />
                          <Tooltip />
                          <Bar dataKey="attempts" name="Attempts" fill="#10B981" radius={[8, 8, 0, 0]} />
                        </BarChart>
                      </ResponsiveContainer>
                    </div>
                  </div>
                </div>
              )}

              <div style={{ marginTop: 32 }}>
                <h2 style={{ fontSize: '1.45rem', marginBottom: 16 }}>My Feedback Analytics</h2>
                {!hasFeedbackData ? (
                  <div className="empty-state">
                    <div className="empty-state-icon"><Star size={24} /></div>
                    <h3>No feedback submitted yet</h3>
                    <p>Submit feedback to see your rating average and category distribution.</p>
                    <Button to="/feedback" variant="secondary">Go to Feedback Form</Button>
                  </div>
                ) : (
                  <div className="charts-grid" style={{ marginTop: 0 }}>
                    <div className="chart-card">
                      <div className="chart-card-head">
                        <h3>Feedback Category Distribution</h3>
                        <span className="badge badge-mint">{metrics.totalFeedback} entries</span>
                      </div>
                      <div className="chart-box">
                        <ResponsiveContainer width="100%" height="100%">
                          <PieChart>
                            <Pie data={feedbackByCategory} dataKey="value" nameKey="name" cx="50%" cy="50%" innerRadius={56} outerRadius={92} paddingAngle={3}>
                              {feedbackByCategory.map((entry, idx) => (
                                <Cell key={entry.name} fill={CAT_COLORS[idx % CAT_COLORS.length]} />
                              ))}
                            </Pie>
                            <Tooltip />
                            <Legend />
                          </PieChart>
                        </ResponsiveContainer>
                      </div>
                    </div>
                    <div className="chart-card" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: 16 }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
                        <div className="card-icon warning" style={{ marginBottom: 0 }}>
                          <Star size={24} />
                        </div>
                        <div>
                          <span className="stat-label">Average Rating</span>
                          <div className="stat-value">{metrics.avgRating} / 5.0</div>
                        </div>
                      </div>
                      <Button to="/feedback" variant="secondary" size="sm" style={{ alignSelf: 'flex-start' }}>
                        Submit More Feedback
                      </Button>
                    </div>
                  </div>
                )}
              </div>
            </>
          )}
        </div>
      </section>
    </>
  );
}
