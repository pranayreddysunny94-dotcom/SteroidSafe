import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import {
  CheckCircle2,
  ClipboardCheck,
  Clock,
  Database,
  Eye,
  Info,
  LogOut,
  Plus,
  RotateCcw,
  ShieldAlert,
  ShieldCheck,
  Users,
  X,
  XCircle,
} from 'lucide-react';
import { useAdminAuth } from '../context/AdminAuthContext';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { STORAGE_KEYS } from '../utils/storage';
import {
  createSampleDemoRecords,
  REGISTRATION_STATUS,
  reviewRegistrationRecord,
} from '../utils/registrationUtils';
import { formatShortDate } from '../utils/quizUtils';
import StatCard from '../components/StatCard';
import SearchBar from '../components/SearchBar';
import Button from '../components/Button';

const STATUS_BADGE = {
  [REGISTRATION_STATUS.PENDING]: 'warning',
  [REGISTRATION_STATUS.APPROVED]: 'success',
  [REGISTRATION_STATUS.REJECTED]: 'danger',
};

const FILTER_TABS = [
  'All',
  REGISTRATION_STATUS.PENDING,
  REGISTRATION_STATUS.APPROVED,
  REGISTRATION_STATUS.REJECTED,
];

export default function AdminDashboard() {
  const { admin, logoutAdmin } = useAdminAuth();
  const navigate = useNavigate();
  const [registrations, setRegistrations] = useLocalStorage(STORAGE_KEYS.REGISTRATIONS, []);

  const [query, setQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [selectedRecord, setSelectedRecord] = useState(null);
  const [reviewNote, setReviewNote] = useState('');

  const list = Array.isArray(registrations) ? registrations : [];

  const summary = useMemo(() => {
    return {
      total: list.length,
      pending: list.filter((r) => r.status === REGISTRATION_STATUS.PENDING).length,
      approved: list.filter((r) => r.status === REGISTRATION_STATUS.APPROVED).length,
      rejected: list.filter((r) => r.status === REGISTRATION_STATUS.REJECTED).length,
    };
  }, [list]);

  const filteredList = useMemo(() => {
    const q = query.trim().toLowerCase();
    return list.filter((item) => {
      if (statusFilter !== 'All' && item.status !== statusFilter) return false;
      if (!q) return true;
      return (
        String(item.registrationId || '').toLowerCase().includes(q) ||
        String(item.fullName || '').toLowerCase().includes(q) ||
        String(item.email || '').toLowerCase().includes(q) ||
        String(item.city || '').toLowerCase().includes(q)
      );
    });
  }, [list, query, statusFilter]);

  const applyDecision = (status) => {
    if (!selectedRecord) return;
    const updated = reviewRegistrationRecord(selectedRecord.id, {
      status,
      reviewNote,
      reviewedBy: admin?.name || 'Local Demo Admin',
    });
    if (updated) {
      setRegistrations((prev) =>
        (Array.isArray(prev) ? prev : []).map((r) => (r.id === updated.id ? updated : r))
      );
      setSelectedRecord(updated);
      toast.success(`${updated.registrationId} marked as ${status}.`);
    }
  };

  const handleLoadSamples = () => {
    const res = createSampleDemoRecords();
    setRegistrations(res.records);
    toast.info(res.added > 0 ? `Loaded ${res.added} sample demo records.` : 'Sample records already loaded.');
  };

  const handleLogout = () => {
    logoutAdmin();
    toast.info('Signed out of Local Admin Demo.');
    navigate('/admin/login', { replace: true });
  };

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: 16 }}>
            <div className="page-hero-inner">
              <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 12 }}>
                <span className="eyebrow" style={{ marginBottom: 0 }}>
                  <ShieldCheck size={14} /> Module 6 • Local Admin Demo
                </span>
                <span className="badge badge-warning">This Browser Only</span>
              </div>
              <h1>Registration Verification Demo</h1>
              <p>
                Signed in as <strong>{admin?.name}</strong>. Review, approve, or reject demo
                registrations stored strictly inside this browser.
              </p>
            </div>
            <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
              <Button variant="secondary" size="sm" onClick={handleLoadSamples}>
                <Plus size={15} /> Load Sample Demo Records
              </Button>
              <Button variant="danger-ghost" size="sm" onClick={handleLogout}>
                <LogOut size={15} /> Logout
              </Button>
            </div>
          </div>
        </div>
      </section>

      <section className="section section-alt">
        <div className="container">
          <div className="grid-2" style={{ gap: 16, marginBottom: 24 }}>
            <div className="disclaimer-banner warning">
              <ShieldAlert size={19} />
              <p>
                <strong>Local Demonstration Only:</strong> This frontend-only panel cannot see or
                review registrations created on other devices or browsers.
              </p>
            </div>
            <div className="disclaimer-banner">
              <Info size={19} />
              <p>
                <strong>Google Forms Are Separate:</strong> Responses from{' '}
                <code>/participate/register</code> stay inside Google Forms and do{' '}
                <strong>not</strong> appear here automatically.
              </p>
            </div>
          </div>

          <div className="grid-4">
            <StatCard label="Total Registrations" value={summary.total} sub="This browser" icon={Users} />
            <StatCard label="Pending" value={summary.pending} sub="Awaiting review" icon={Clock} />
            <StatCard label="Approved" value={summary.approved} sub="Marked approved" icon={CheckCircle2} />
            <StatCard label="Rejected" value={summary.rejected} sub="Marked rejected" icon={XCircle} />
          </div>

          <div className="card" style={{ marginTop: 26 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 14, flexWrap: 'wrap', marginBottom: 18 }}>
              <div style={{ flex: 1, minWidth: 240, maxWidth: 420 }}>
                <SearchBar value={query} onChange={setQuery} placeholder="Search ID, name, email, city..." />
              </div>
              <div className="tab-bar" style={{ marginBottom: 0 }}>
                {FILTER_TABS.map((tab) => (
                  <button
                    key={tab}
                    type="button"
                    className={`tab-btn${statusFilter === tab ? ' active' : ''}`}
                    onClick={() => setStatusFilter(tab)}
                    style={{ fontSize: '0.8rem', padding: '7px 12px' }}
                  >
                    {tab}
                  </button>
                ))}
              </div>
            </div>

            {filteredList.length === 0 ? (
              <div className="empty-state">
                <div className="empty-state-icon"><Database size={24} /></div>
                <h3>No matching local registrations</h3>
                <p>Register a demo user via /register or click &ldquo;Load Sample Demo Records&rdquo; above.</p>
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
                      <th>Date</th>
                      <th>Status</th>
                      <th>Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredList.map((rec) => (
                      <tr key={rec.id}>
                        <td><code style={{ fontSize: '0.8rem', fontWeight: 700 }}>{rec.registrationId}</code></td>
                        <td>
                          <strong>{rec.fullName}</strong>
                          {rec.isSampleDemo && <span className="badge badge-info" style={{ marginLeft: 6, fontSize: '0.68rem', padding: '2px 6px' }}>Sample</span>}
                        </td>
                        <td>{rec.email}</td>
                        <td>{rec.ageGroup}</td>
                        <td>{rec.occupation}</td>
                        <td>{rec.city}</td>
                        <td>{formatShortDate(rec.registeredAt)}</td>
                        <td><span className={`badge badge-${STATUS_BADGE[rec.status] || 'mint'}`}>{rec.status}</span></td>
                        <td>
                          <Button variant="secondary" size="sm" onClick={() => { setSelectedRecord(rec); setReviewNote(rec.reviewNote || ''); }}>
                            <Eye size={14} /> Review
                          </Button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>

          {selectedRecord && (
            <div className="admin-modal-backdrop" role="dialog" aria-modal="true" aria-label="Review registration">
              <div className="card admin-modal">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 12, marginBottom: 16 }}>
                  <div>
                    <span className={`badge badge-${STATUS_BADGE[selectedRecord.status] || 'mint'}`} style={{ marginBottom: 8 }}>{selectedRecord.status}</span>
                    <h2>{selectedRecord.fullName}</h2>
                    <span style={{ fontSize: '0.84rem', color: 'var(--text-muted)' }}>{selectedRecord.registrationId}</span>
                  </div>
                  <button type="button" className="theme-toggle" onClick={() => setSelectedRecord(null)} aria-label="Close"><X size={18} /></button>
                </div>

                <div className="profile-meta-list" style={{ marginBottom: 16 }}>
                  <div><span>Email</span><strong>{selectedRecord.email}</strong></div>
                  <div><span>Age Group</span><strong>{selectedRecord.ageGroup}</strong></div>
                  <div><span>Occupation</span><strong>{selectedRecord.occupation}</strong></div>
                  <div><span>City</span><strong>{selectedRecord.city}</strong></div>
                </div>

                <div className="form-group">
                  <label className="form-label" htmlFor="review-note">Review Note (local only)</label>
                  <textarea id="review-note" className="form-control" style={{ minHeight: 88 }} value={reviewNote} onChange={(e) => setReviewNote(e.target.value)} maxLength={400} />
                </div>

                <div style={{ display: 'flex', gap: 10, justifyContent: 'space-between', flexWrap: 'wrap' }}>
                  <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
                    <Button variant="emerald" onClick={() => applyDecision(REGISTRATION_STATUS.APPROVED)}>
                      <CheckCircle2 size={16} /> Approve
                    </Button>
                    <Button variant="danger-ghost" onClick={() => applyDecision(REGISTRATION_STATUS.REJECTED)}>
                      <XCircle size={16} /> Reject
                    </Button>
                    {selectedRecord.status !== REGISTRATION_STATUS.PENDING && (
                      <Button variant="secondary" onClick={() => applyDecision(REGISTRATION_STATUS.PENDING)}>
                        <RotateCcw size={15} /> Set Pending
                      </Button>
                    )}
                  </div>
                  <Button variant="ghost" onClick={() => setSelectedRecord(null)}>Close</Button>
                </div>
              </div>
            </div>
          )}

          <div className="card" style={{ marginTop: 26 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 14 }}>
              <ClipboardCheck size={20} style={{ color: 'var(--color-emerald)' }} />
              <h2 style={{ fontSize: '1.25rem' }}>Verification History (This Browser)</h2>
            </div>
            {list.filter((r) => r.status !== REGISTRATION_STATUS.PENDING).length === 0 ? (
              <p style={{ color: 'var(--text-muted)' }}>No reviewed registrations yet.</p>
            ) : (
              <div className="grid-2" style={{ gap: 14 }}>
                {list.filter((r) => r.status !== REGISTRATION_STATUS.PENDING).map((r) => (
                  <div key={r.id} className="risk-effect-item">
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
                      <strong>{r.fullName} ({r.registrationId})</strong>
                      <span className={`badge badge-${STATUS_BADGE[r.status] || 'mint'}`}>{r.status}</span>
                    </div>
                    <p style={{ fontSize: '0.84rem' }}><strong>Note:</strong> {r.reviewNote || 'No note recorded.'}</p>
                    <span style={{ display: 'block', fontSize: '0.76rem', color: 'var(--text-muted)', marginTop: 4 }}>
                      Reviewed {formatShortDate(r.reviewedAt)} by {r.reviewedBy || 'Local Demo Admin'}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
