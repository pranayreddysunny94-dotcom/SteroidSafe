import { useCallback, useEffect, useState } from 'react';
import { toast } from 'react-toastify';
import {
  CalendarDays,
  CheckCircle2,
  Dumbbell,
  Edit3,
  Info,
  LogIn,
  Moon,
  Plus,
  Save,
  Trash2,
  Utensils,
  XCircle,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import {
  createFitnessPlan,
  deleteFitnessPlan,
  fetchFitnessPlans,
  updateFitnessPlan,
} from '../api/fitnessApi';
import { extractApiError } from '../api/apiClient';
import {
  ACTIVITY_CATEGORIES,
  FITNESS_DAYS,
  SAFE_FITNESS_DONTS,
  SAFE_FITNESS_DOS,
} from '../data/resources';
import Button from '../components/Button';
import { trackVisitedModule } from '../utils/storage';

const CATEGORY_BADGE_MAP = Object.fromEntries(ACTIVITY_CATEGORIES.map((c) => [c.id, c.badge]));

const EDUCATION_TABS = [
  {
    id: 'training',
    label: 'Training',
    icon: Dumbbell,
    heading: 'Structured, Progressive Training',
    intro: 'Sustainable strength grows when your routine challenges you gradually while respecting form and realistic pacing.',
    points: [
      { title: 'Structured Workout Routines', detail: 'Balance push, pull, legs, core, cardio, and mobility across the week.' },
      { title: 'Progressive Training', detail: 'Increase reps, control, or resistance gradually over time.' },
      { title: 'Proper Exercise Technique', detail: 'Prioritize safe joint alignment before adding load.' },
      { title: 'Consistency & Realistic Goals', detail: 'Visible progress takes months of steady effort.' },
    ],
  },
  {
    id: 'nutrition',
    label: 'Nutrition',
    icon: Utensils,
    heading: 'Balanced Whole-Food Nutrition',
    intro: 'Food fuels workouts and supports tissue repair. Consult a dietitian or physician for individualized plans.',
    points: [
      { title: 'Protein Sources', detail: 'Beans, lentils, eggs, fish, poultry, dairy, tofu, or nuts.' },
      { title: 'Complex Carbohydrates', detail: 'Whole grains, oats, fruits, vegetables, and legumes.' },
      { title: 'Healthy Fats', detail: 'Avocados, olive oil, seeds, nuts, and fatty fish.' },
      { title: 'Hydration', detail: 'Drink water steadily before, during, and after activity.' },
    ],
  },
  {
    id: 'recovery',
    label: 'Recovery',
    icon: Moon,
    heading: 'Rest, Sleep & Avoiding Overtraining',
    intro: 'Progress happens during recovery—not just while exercising.',
    points: [
      { title: 'Quality Sleep', detail: 'Supports natural hormone regulation, repair, focus, and mood.' },
      { title: 'Scheduled Rest Days', detail: 'Include lighter mobility days or complete rest each week.' },
      { title: 'Avoiding Overtraining', detail: 'Watch for persistent fatigue, soreness, or disrupted sleep.' },
      { title: 'Listening to Your Body', detail: 'Pause and consult a professional for sharp pain or dizziness.' },
    ],
  },
];

export default function SafeFitness() {
  const { isAuthenticated } = useAuth();
  const [eduTab, setEduTab] = useState('training');
  const [plans, setPlans] = useState([]);
  const [activePlanId, setActivePlanId] = useState(null);
  const [planName, setPlanName] = useState('My Weekly Safe Fitness Plan');
  const [activities, setActivities] = useState([]);
  const [saving, setSaving] = useState(false);

  // Activity form state
  const [day, setDay] = useState('Monday');
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('Strength Training');
  const [duration, setDuration] = useState('45');
  const [editIdx, setEditIdx] = useState(null);

  useEffect(() => {
    trackVisitedModule('safe-fitness');
  }, []);

  const loadPlans = useCallback(async () => {
    if (!isAuthenticated) {
      setPlans([]);
      return;
    }
    try {
      const list = await fetchFitnessPlans();
      setPlans(list);
      if (list.length > 0 && !activePlanId) {
        const first = list[0];
        setActivePlanId(first.id);
        setPlanName(first.planName);
        setActivities(first.activities || []);
      }
    } catch (err) {
      toast.error(extractApiError(err, 'Failed to load fitness plans.'));
    }
  }, [isAuthenticated, activePlanId]);

  useEffect(() => {
    loadPlans();
  }, [loadPlans]);

  const currentEdu = EDUCATION_TABS.find((t) => t.id === eduTab) || EDUCATION_TABS[0];
  const CurrentEduIcon = currentEdu.icon;

  const selectPlan = (plan) => {
    setActivePlanId(plan.id);
    setPlanName(plan.planName);
    setActivities(plan.activities || []);
    setEditIdx(null);
  };

  const handleNewPlanDraft = () => {
    setActivePlanId(null);
    setPlanName('New Weekly Fitness Plan');
    setActivities([]);
    setEditIdx(null);
  };

  const handleAddOrUpdateActivity = (e) => {
    e.preventDefault();
    if (!title.trim()) {
      toast.error('Please enter an activity name.');
      return;
    }
    const entry = {
      activityDay: day,
      activityName: title.trim(),
      category,
      durationMinutes: Math.max(5, Math.min(300, Number(duration) || 30)),
    };
    if (editIdx !== null) {
      setActivities((prev) => prev.map((a, idx) => (idx === editIdx ? entry : a)));
      setEditIdx(null);
    } else {
      setActivities((prev) => [...prev, entry]);
    }
    setTitle('');
  };

  const handleEditActivity = (idx) => {
    const a = activities[idx];
    setEditIdx(idx);
    setDay(a.activityDay);
    setTitle(a.activityName);
    setCategory(a.category);
    setDuration(String(a.durationMinutes));
  };

  const handleRemoveActivity = (idx) => {
    setActivities((prev) => prev.filter((_, i) => i !== idx));
    if (editIdx === idx) setEditIdx(null);
  };

  const handleSavePlanToDb = async () => {
    if (!isAuthenticated) {
      toast.info('Please log in to save fitness plans to MySQL.');
      return;
    }
    if (!planName.trim()) {
      toast.error('Please enter a plan name.');
      return;
    }
    setSaving(true);
    try {
      const payload = {
        planName: planName.trim(),
        activities: activities.map((a) => ({
          activityDay: a.activityDay,
          activityName: a.activityName,
          category: a.category,
          durationMinutes: Number(a.durationMinutes),
        })),
      };
      const saved = activePlanId
        ? await updateFitnessPlan(activePlanId, payload)
        : await createFitnessPlan(payload);
      setActivePlanId(saved.id);
      setActivities(saved.activities || []);
      const refreshed = await fetchFitnessPlans();
      setPlans(refreshed);
      toast.success(activePlanId ? 'Fitness plan updated in MySQL!' : 'Fitness plan created in MySQL!');
    } catch (err) {
      toast.error(extractApiError(err, 'Failed to save fitness plan.'));
    } finally {
      setSaving(false);
    }
  };

  const handleDeletePlan = async () => {
    if (!activePlanId) return;
    try {
      await deleteFitnessPlan(activePlanId);
      toast.info('Fitness plan deleted from MySQL.');
      const refreshed = await fetchFitnessPlans();
      setPlans(refreshed);
      if (refreshed.length > 0) {
        selectPlan(refreshed[0]);
      } else {
        handleNewPlanDraft();
      }
    } catch (err) {
      toast.error(extractApiError(err, 'Failed to delete fitness plan.'));
    }
  };

  return (
    <>
      <section className="page-hero">
        <div className="container page-hero-inner">
          <span className="eyebrow">
            <Dumbbell size={14} aria-hidden="true" />
            Natural &amp; Sustainable Health
          </span>
          <h1>Safe Fitness Planner</h1>
          <p>
            Learn balanced training, nutrition, and recovery principles—and save custom weekly
            fitness plans directly in MySQL when signed in.
          </p>
        </div>
      </section>

      <section className="section section-surface">
        <div className="container">
          <div className="split-grid" style={{ alignItems: 'start' }}>
            <div>
              <div className="tab-bar">
                {EDUCATION_TABS.map((tab) => {
                  const Icon = tab.icon;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      className={`tab-btn${eduTab === tab.id ? ' active' : ''}`}
                      onClick={() => setEduTab(tab.id)}
                    >
                      <Icon size={16} />
                      {tab.label}
                    </button>
                  );
                })}
              </div>

              <div className="card" style={{ padding: 28 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 10 }}>
                  <div className="card-icon" style={{ marginBottom: 0 }}>
                    <CurrentEduIcon size={22} />
                  </div>
                  <h2>{currentEdu.heading}</h2>
                </div>
                <p style={{ marginBottom: 20 }}>{currentEdu.intro}</p>
                <div className="grid-2" style={{ gap: 14 }}>
                  {currentEdu.points.map((pt) => (
                    <div key={pt.title} className="risk-effect-item">
                      <h4>{pt.title}</h4>
                      <p>{pt.detail}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div>
              <div className="media-frame">
                <img src="/images/safe-nutrition.jpg" alt="Balanced whole-food recovery meal" />
              </div>
              <div className="disclaimer-banner mint" style={{ marginTop: 18 }}>
                <Info size={18} />
                <p>General fitness education only — does not prescribe individual medical diets.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section section-alt">
        <div className="container">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: 16, marginBottom: 24 }}>
            <div>
              <span className="eyebrow">
                <CalendarDays size={14} />
                MySQL Weekly Planner
              </span>
              <h2>Build &amp; Save Your Weekly Plan</h2>
            </div>

            {!isAuthenticated ? (
              <Button to="/login" variant="primary" size="sm">
                <LogIn size={15} />
                Login to Save Plans
              </Button>
            ) : (
              <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                <Button variant="secondary" size="sm" onClick={handleNewPlanDraft}>
                  <Plus size={15} /> New Plan
                </Button>
                <Button variant="emerald" size="sm" onClick={handleSavePlanToDb} disabled={saving}>
                  <Save size={15} /> {saving ? 'Saving...' : activePlanId ? 'Update Plan' : 'Save Plan'}
                </Button>
                {activePlanId && (
                  <Button variant="danger-ghost" size="sm" onClick={handleDeletePlan}>
                    <Trash2 size={15} /> Delete
                  </Button>
                )}
              </div>
            )}
          </div>

          {isAuthenticated && plans.length > 0 && (
            <div className="tab-bar">
              {plans.map((p) => (
                <button
                  key={p.id}
                  type="button"
                  className={`tab-btn${activePlanId === p.id ? ' active' : ''}`}
                  onClick={() => selectPlan(p)}
                >
                  {p.planName} ({p.activities?.length || 0})
                </button>
              ))}
            </div>
          )}

          <div className="planner-layout">
            <form className="card" onSubmit={handleAddOrUpdateActivity}>
              <div className="form-group">
                <label className="form-label" htmlFor="plan-name-input">Plan Name</label>
                <input
                  id="plan-name-input"
                  type="text"
                  className="form-control"
                  value={planName}
                  onChange={(e) => setPlanName(e.target.value)}
                  maxLength={120}
                />
              </div>

              <h3 style={{ marginBottom: 14, fontSize: '1.08rem' }}>
                {editIdx !== null ? 'Edit Activity' : 'Add Activity'}
              </h3>

              <div className="form-group">
                <label className="form-label" htmlFor="planner-day">Day</label>
                <select id="planner-day" className="form-control" value={day} onChange={(e) => setDay(e.target.value)}>
                  {FITNESS_DAYS.map((d) => <option key={d} value={d}>{d}</option>)}
                </select>
              </div>
              <div className="form-group">
                <label className="form-label" htmlFor="planner-title">Activity Name</label>
                <input
                  id="planner-title"
                  type="text"
                  className="form-control"
                  placeholder="e.g., Full-Body Strength"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                />
              </div>
              <div className="form-group">
                <label className="form-label" htmlFor="planner-category">Category</label>
                <select id="planner-category" className="form-control" value={category} onChange={(e) => setCategory(e.target.value)}>
                  {ACTIVITY_CATEGORIES.map((c) => <option key={c.id} value={c.id}>{c.id}</option>)}
                </select>
              </div>
              <div className="form-group">
                <label className="form-label" htmlFor="planner-duration">Duration (minutes)</label>
                <input
                  id="planner-duration"
                  type="number"
                  min={5}
                  max={300}
                  className="form-control"
                  value={duration}
                  onChange={(e) => setDuration(e.target.value)}
                />
              </div>

              <Button type="submit" variant="primary" style={{ width: '100%' }}>
                <Plus size={16} />
                {editIdx !== null ? 'Update Activity in Draft' : 'Add to Draft'}
              </Button>
            </form>

            <div className="days-grid">
              {FITNESS_DAYS.map((d) => {
                const dayItems = activities
                  .map((item, idx) => ({ item, idx }))
                  .filter(({ item }) => item.activityDay === d);

                return (
                  <div key={d} className="day-card">
                    <div className="day-card-header">
                      <h4>{d}</h4>
                      <span className="badge badge-mint">{dayItems.length}</span>
                    </div>
                    {dayItems.length === 0 ? (
                      <p style={{ fontSize: '0.84rem', color: 'var(--text-muted)' }}>No activity planned.</p>
                    ) : (
                      dayItems.map(({ item, idx }) => (
                        <div key={`${d}-${idx}`} className="activity-chip">
                          <div className="activity-chip-top">
                            <strong>{item.activityName}</strong>
                            <div className="activity-actions">
                              <button type="button" onClick={() => handleEditActivity(idx)} aria-label="Edit"><Edit3 size={14} /></button>
                              <button type="button" onClick={() => handleRemoveActivity(idx)} style={{ color: 'var(--color-danger)' }} aria-label="Delete"><Trash2 size={14} /></button>
                            </div>
                          </div>
                          <div className="activity-chip-meta">
                            <span className={`badge badge-${CATEGORY_BADGE_MAP[item.category] || 'mint'}`} style={{ fontSize: '0.7rem', padding: '2px 8px' }}>
                              {item.category}
                            </span>
                            <span>{item.durationMinutes} min</span>
                          </div>
                        </div>
                      ))
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <section className="section section-surface">
        <div className="container">
          <div className="section-header">
            <span className="eyebrow">Safe Training Checklist</span>
            <h2>Do&rsquo;s and Don&rsquo;ts of healthy fitness</h2>
          </div>
          <div className="dodont-grid">
            <div className="dodont-card do">
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 14 }}>
                <CheckCircle2 size={24} style={{ color: 'var(--color-emerald)' }} />
                <h3>Do</h3>
              </div>
              <ul className="bullet-list">
                {SAFE_FITNESS_DOS.map((text) => (
                  <li key={text}><CheckCircle2 size={17} style={{ color: 'var(--color-emerald)' }} /><span>{text}</span></li>
                ))}
              </ul>
            </div>
            <div className="dodont-card dont">
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 14 }}>
                <XCircle size={24} style={{ color: 'var(--color-danger)' }} />
                <h3>Don&rsquo;t</h3>
              </div>
              <ul className="bullet-list">
                {SAFE_FITNESS_DONTS.map((text) => (
                  <li key={text}><XCircle size={17} style={{ color: 'var(--color-danger)' }} /><span>{text}</span></li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
