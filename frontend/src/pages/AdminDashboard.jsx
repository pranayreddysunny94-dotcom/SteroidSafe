import { useCallback, useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Legend,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import {
  Award,
  CheckCircle2,
  ClipboardCheck,
  Clock,
  Database,
  Eye,
  Info,
  LogOut,
  MessageSquare,
  RefreshCw,
  ShieldCheck,
  Users,
  X,
  XCircle,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import {
  approveRegistration,
  fetchAdminDashboard,
  fetchAdminFeedback,
  fetchAdminQuizStats,
  fetchAdminUsers,
  fetchVerificationHistory,
  rejectRegistration,
} from '../api/adminApi';
import { extractApiError } from '../api/apiClient';
import { formatShortDate } from '../utils/quizUtils';
import StatCard from '../components/StatCard';
import SearchBar from '../components/SearchBar';
import Button from '../components/Button';

const STATUS_BADGE = {
  PENDING: 'warning',
  APPROVED: 'success',
  REJECTED: 'danger',
};

const PIE_COLORS = ['#D97706', '#059669', '#DC2626'];
const CAT_COLORS = ['#0F3D2E', '#059669', '#10B981', '#2563EB', '#D97706'];
const STATUS_FILTERS = ['ALL', 'PENDING', 'APPROVED', 'REJECTED'];

export default function AdminDashboard() {
  const { user: admin, logout } = useAuth();
  const navigate = useNavigate();

  const [tab, setTab] = useState('users'); // users | history | feedback | quizzes
  const [dashboard, setDashboard] = useState(null);
  const [users, setUsers] = useState([]);
  const [history, setHistory] = useState([]);
  const [feedback, setFeedback] = useState([]);
  const [quizStats, setQuizStats] = useState(null);
  const [loading, setLoading] = useState(true);

  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('ALL');
  const [selectedUser, setSelectedUser] = useState(null);
  const [reviewNote, setReviewNote] = useState('');
  const [deciding, setDeciding] = useState(false);

  const loadAll = useCallback(async () => {
    setLoading(true);
    try {
      const [dashData, userData, histData, fbData, qData] = await Promise.all([
        fetchAdminDashboard(),
        fetchAdminUsers({ search, status: statusFilter }),
        fetchVerificationHistory(),
        fetchAdminFeedback(),
        fetchAdminQuizStats(),
      ]);
      setDashboard(dashData);
      setUsers(userData);
      setHistory(histData);
      setFeedback(fbData);
      setQuizStats(qData);
    } catch (err) {
      toast.error(extractApiError(err, 'Failed to load admin data.'));
    } finally {
      setLoading(false);
    }
  }, [search, statusFilter]);

  useEffect(() => {
    const timer = setTimeout(() => {
      loadAll();
    }, 180);
    return () => clearTimeout(timer);
  }, [loadAll]);

  const openReview = (rec) => {
    setSelectedUser(rec);
    setReviewNote('');
  };

  const handleDecision = async (action) => {
    if (!selectedUser) return;
    setDeciding(true);
    try {
      const updated =
        action === 'APPROVE'
          ? await approveRegistration(selectedUser.id, reviewNote.trim())
          : await rejectRegistration(selectedUser.id, reviewNote.trim());
      setSelectedUser(updated);
      toast.success(`${updated.fullName} marked as ${updated.verificationStatus}.`);
      setReviewNote('');
      await loadAll();
    } catch (err) {
      toast.error(extractApiError(err, 'Could not update verification status.'));
    } finally {
      setDeciding(false);
    }
  };

  const handleLogout = async () => {
    await logout();
    toast.info('Signed out of administrator portal.');
    navigate('/admin/login', { replace: true });
  };

  const statusChartData = dashboard
    ? [
        { name: 'Pending', value: dashboard.pendingRegistrations },
        { name: 'Approved', value: dashboard.approvedRegistrations },
        { name: 'Rejected', value: dashboard.rejectedRegistrations },
      ].filter((d) => d.value > 0)
    : [];

  const feedbackCategoryData = dashboard?.feedbackByCategory
    ? Object.entries(dashboard.feedbackByCategory).map(([name, value]) => ({ name, value }))
    : [];

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: 16 }}>
            <div className="page-hero-inner">
              <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 12 }}>
                <span className="eyebrow" style={{ marginBottom: 0 }}>
                  <ShieldCheck size={14} aria-hidden="true" />
                  Admin Dashboard (MySQL)
                </span>
                <span className="badge badge-danger">Role: ADMIN</span>
              </div>
              <h1>Verification &amp; Analytics</h1>
              <p>
                Signed in as <strong>{admin?.fullName}</strong> ({admin?.email}). Live statistics
                and audit logs loaded directly from Spring Boot + MySQL.
              </p>
            </div>
            <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
              <Button variant="secondary" size="sm" onClick={loadAll} disabled={loading}>
                <RefreshCw size={15} aria-hidden="true" />
                Refresh
              </Button>
              <Button variant="danger-ghost" size="sm" onClick={handleLogout}>
                <LogOut size={15} aria-hidden="true" />
                Admin Logout
              </Button>
            </div>
          </div>
        </div>
      </section>

      <section className="section section-alt">
        <div className="container">
          <div className="disclaimer-banner" style={{ marginBottom: 24 }}>
            <Info size={19} aria-hidden="true" />
            <p>
              <strong>Google Forms Separation:</strong> Responses submitted on Google Forms (
              <code>/participate/register</code>) do not automatically enter MySQL unless a
              separate Google Sheets API or Apps Script webhook integration is configured on the
              server.
            </p>
          </div>

          {/* 6 Real Database KPI Cards */}
          <div className="grid-3" style={{ gap: 18 }}>
            <StatCard
              label="Total Users"
              value={dashboard?.totalUsers ?? '—'}
              sub="Registered in MySQL"
              icon={Users}
            />
            <StatCard
              label="Pending Registrations"
              value={dashboard?.pendingRegistrations ?? '—'}
              sub="Awaiting admin review"
              icon={Clock}
            />
            <StatCard
              label="Approved Registrations"
              value={dashboard?.approvedRegistrations ?? '—'}
              sub="Verified accounts"
              icon={CheckCircle2}
            />
            <StatCard
              label="Rejected Registrations"
              value={dashboard?.rejectedRegistrations ?? '—'}
              sub="Rejected accounts"
              icon={XCircle}
            />
            <StatCard
              label="Total Feedback"
              value={dashboard?.totalFeedback ?? '—'}
              sub={dashboard?.totalFeedback ? `Avg rating: ${dashboard.averageFeedbackRating} / 5` : 'No feedback yet'}
              icon={MessageSquare}
            />
            <StatCard
              label="Total Quiz Attempts"
              value={dashboard?.totalQuizAttempts ?? '—'}
              sub={dashboard?.totalQuizAttempts ? `Avg score: ${dashboard.averageQuizScore}%` : 'No attempts yet'}
              icon={Award}
            />
          </div>

          {/* Real Database Charts */}
          <div className="charts-grid">
            <div className="chart-card">
              <div className="chart-card-head">
                <h3>Registration Status Distribution</h3>
                <span className="badge badge-mint">Live DB</span>
              </div>
              {statusChartData.length === 0 ? (
                <p style={{ color: 'var(--text-muted)', padding: '32px 0', textAlign: 'center' }}>
                  No registrations recorded yet.
                </p>
              ) : (
                <div className="chart-box">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={statusChartData}
                        dataKey="value"
                        nameKey="name"
                        cx="50%"
                        cy="50%"
                        innerRadius={58}
                        outerRadius={92}
                        paddingAngle={4}
                      >
                        {statusChartData.map((entry, idx) => (
                          <Cell key={entry.name} fill={PIE_COLORS[idx % PIE_COLORS.length]} />
                        ))}
                      </Pie>
                      <Tooltip />
                      <Legend />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
              )}
            </div>

            <div className="chart-card">
              <div className="chart-card-head">
                <h3>Feedback by Category</h3>
                <span className="badge badge-info">Live DB</span>
              </div>
              {feedbackCategoryData.length === 0 ? (
                <p style={{ color: 'var(--text-muted)', padding: '32px 0', textAlign: 'center' }}>
                  No feedback submitted yet.
                </p>
              ) : (
                <div className="chart-box">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={feedbackCategoryData}>
                      <CartesianGrid strokeDasharray="3 3" stroke="var(--border-subtle)" />
                      <XAxis dataKey="name" stroke="var(--text-muted)" fontSize={11} />
                      <YAxis allowDecimals={false} stroke="var(--text-muted)" fontSize={12} />
                      <Tooltip />
                      <Bar dataKey="value" name="Submissions" radius={[8, 8, 0, 0]}>
                        {feedbackCategoryData.map((entry, idx) => (
                          <Cell key={entry.name} fill={CAT_COLORS[idx % CAT_COLORS.length]} />
                        ))}
                      </Bar>
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              )}
            </div>
          </div>

          {/* Section Tabs */}
          <div className="tab-bar" style={{ marginTop: 32 }}>
            {[
              { id: 'users', label: `Users (${users.length})` },
              { id: 'history', label: `Verification History (${history.length})` },
              { id: 'feedback', label: `Feedback (${feedback.length})` },
              { id: 'quizzes', label: 'Quiz Statistics' },
            ].map((item) => (
              <button
                key={item.id}
                type="button"
                className={`tab-btn${tab === item.id ? ' active' : ''}`}
                onClick={() => setTab(item.id)}
              >
                {item.label}
              </button>
            ))}
          </div>

          {/* TAB: USERS */}
          {tab === 'users' && (
            <div className="card">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 14, marginBottom: 18 }}>
                <div style={{ flex: 1, minWidth: 260, maxWidth: 440 }}>
                  <SearchBar
                    value={search}
                    onChange={setSearch}
                    placeholder="Search users by name or email..."
                  />
                </div>
                <div className="tab-bar" style={{ marginBottom: 0 }}>
                  {STATUS_FILTERS.map((st) => (
                    <button
                      key={st}
                      type="button"
                      className={`tab-btn${statusFilter === st ? ' active' : ''}`}
                      onClick={() => setStatusFilter(st)}
                      style={{ fontSize: '0.8rem', padding: '7px 12px' }}
                    >
                      {st}
                    </button>
                  ))}
                </div>
              </div>

              {users.length === 0 ? (
                <div className="empty-state">
                  <div className="empty-state-icon"><Database size={24} /></div>
                  <h3>No users found</h3>
                  <p>Adjust your search or status filter, or wait for new user registrations.</p>
                </div>
              ) : (
                <div className="comparison-table-wrap">
                  <table className="comparison-table">
                    <thead>
                      <tr>
                        <th>ID</th>
                        <th>Full Name</th>
                        <th>Email</th>
                        <th>Age Group</th>
                        <th>Occupation</th>
                        <th>City</th>
                        <th>Role</th>
                        <th>Registered</th>
                        <th>Status</th>
                        <th>Action</th>
                      </tr>
                    </thead>
                    <tbody>
                      {users.map((u) => (
                        <tr key={u.id}>
                          <td>#{u.id}</td>
                          <td><strong>{u.fullName}</strong></td>
                          <td>{u.email}</td>
                          <td>{u.ageGroup}</td>
                          <td>{u.occupation}</td>
                          <td>{u.city}</td>
                          <td><span className="badge badge-info">{u.role}</span></td>
                          <td>{formatShortDate(u.createdAt)}</td>
                          <td>
                            <span className={`badge badge-${STATUS_BADGE[u.verificationStatus] || 'mint'}`}>
                              {u.verificationStatus}
                            </span>
                          </td>
                          <td>
                            <Button variant="secondary" size="sm" onClick={() => openReview(u)}>
                              <Eye size={14} aria-hidden="true" />
                              Review
                            </Button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          )}

          {/* TAB: VERIFICATION HISTORY */}
          {tab === 'history' && (
            <div className="card">
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 16 }}>
                <ClipboardCheck size={20} style={{ color: 'var(--color-emerald)' }} />
                <h2 style={{ fontSize: '1.25rem' }}>Verification Audit Log</h2>
              </div>
              {history.length === 0 ? (
                <p style={{ color: 'var(--text-muted)' }}>No verification decisions recorded yet.</p>
              ) : (
                <div className="comparison-table-wrap">
                  <table className="comparison-table">
                    <thead>
                      <tr>
                        <th>Date</th>
                        <th>User</th>
                        <th>Administrator</th>
                        <th>Transition</th>
                        <th>Review Note</th>
                      </tr>
                    </thead>
                    <tbody>
                      {history.map((h) => (
                        <tr key={h.id}>
                          <td>{formatShortDate(h.reviewedAt)}</td>
                          <td>
                            <strong>{h.userName}</strong>
                            <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>{h.userEmail}</div>
                          </td>
                          <td>{h.adminName}</td>
                          <td>
                            <span className={`badge badge-${STATUS_BADGE[h.previousStatus] || 'mint'}`}>
                              {h.previousStatus}
                            </span>
                            {' → '}
                            <span className={`badge badge-${STATUS_BADGE[h.newStatus] || 'mint'}`}>
                              {h.newStatus}
                            </span>
                          </td>
                          <td>{h.reviewNote || '—'}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          )}

          {/* TAB: FEEDBACK */}
          {tab === 'feedback' && (
            <div className="card">
              <h2 style={{ fontSize: '1.25rem', marginBottom: 16 }}>All Feedback Submissions</h2>
              {feedback.length === 0 ? (
                <p style={{ color: 'var(--text-muted)' }}>No feedback submissions in the database yet.</p>
              ) : (
                <div className="comparison-table-wrap">
                  <table className="comparison-table">
                    <thead>
                      <tr>
                        <th>Date</th>
                        <th>Submitted By</th>
                        <th>Category</th>
                        <th>Rating</th>
                        <th>Message</th>
                      </tr>
                    </thead>
                    <tbody>
                      {feedback.map((f) => (
                        <tr key={f.id}>
                          <td>{formatShortDate(f.createdAt)}</td>
                          <td>
                            <strong>{f.userName}</strong>
                            {f.userEmail && (
                              <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>{f.userEmail}</div>
                            )}
                          </td>
                          <td><span className="badge badge-mint">{f.category}</span></td>
                          <td><strong>{f.rating} / 5</strong></td>
                          <td>{f.message}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          )}

          {/* TAB: QUIZ STATS */}
          {tab === 'quizzes' && (
            <div className="card">
              <h2 style={{ fontSize: '1.25rem', marginBottom: 16 }}>Quiz Performance by Difficulty</h2>
              {!quizStats || quizStats.byLevel.length === 0 ? (
                <p style={{ color: 'var(--text-muted)' }}>No quiz attempts recorded in MySQL yet.</p>
              ) : (
                <div className="chart-box">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={quizStats.byLevel}>
                      <CartesianGrid strokeDasharray="3 3" stroke="var(--border-subtle)" />
                      <XAxis dataKey="level" stroke="var(--text-muted)" />
                      <YAxis stroke="var(--text-muted)" />
                      <Tooltip />
                      <Legend />
                      <Bar dataKey="attempts" name="Attempts" fill="#0F3D2E" radius={[8, 8, 0, 0]} />
                      <Bar dataKey="averageScore" name="Avg Score %" fill="#10B981" radius={[8, 8, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              )}
            </div>
          )}

          {/* Modal for Reviewing a User */}
          {selectedUser && (
            <div className="admin-modal-backdrop" role="dialog" aria-modal="true" aria-label="Review user registration">
              <div className="card admin-modal">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 12, marginBottom: 18 }}>
                  <div>
                    <span className={`badge badge-${STATUS_BADGE[selectedUser.verificationStatus] || 'mint'}`} style={{ marginBottom: 8 }}>
                      {selectedUser.verificationStatus}
                    </span>
                    <h2 style={{ fontSize: '1.38rem' }}>{selectedUser.fullName}</h2>
                    <span style={{ fontSize: '0.84rem', color: 'var(--text-muted)' }}>
                      User ID #{selectedUser.id} &bull; {selectedUser.role}
                    </span>
                  </div>
                  <button type="button" className="theme-toggle" onClick={() => setSelectedUser(null)} aria-label="Close">
                    <X size={18} />
                  </button>
                </div>

                <div className="profile-meta-list" style={{ marginBottom: 18 }}>
                  <div><span>Email</span><strong>{selectedUser.email}</strong></div>
                  <div><span>Age Group</span><strong>{selectedUser.ageGroup}</strong></div>
                  <div><span>Occupation</span><strong>{selectedUser.occupation}</strong></div>
                  <div><span>City</span><strong>{selectedUser.city}</strong></div>
                </div>

                <div className="form-group">
                  <label className="form-label" htmlFor="review-note-input">
                    Review Note (saved to audit history)
                  </label>
                  <textarea
                    id="review-note-input"
                    className="form-control"
                    style={{ minHeight: 90 }}
                    placeholder="Optional note explaining this approval or rejection..."
                    value={reviewNote}
                    onChange={(e) => setReviewNote(e.target.value)}
                    maxLength={600}
                  />
                </div>

                <div style={{ display: 'flex', gap: 10, justifyContent: 'space-between', flexWrap: 'wrap' }}>
                  <div style={{ display: 'flex', gap: 10 }}>
                    <Button variant="emerald" disabled={deciding} onClick={() => handleDecision('APPROVE')}>
                      <CheckCircle2 size={16} />
                      Approve
                    </Button>
                    <Button variant="danger-ghost" disabled={deciding} onClick={() => handleDecision('REJECT')}>
                      <XCircle size={16} />
                      Reject
                    </Button>
                  </div>
                  <Button variant="ghost" onClick={() => setSelectedUser(null)}>
                    Close
                  </Button>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
