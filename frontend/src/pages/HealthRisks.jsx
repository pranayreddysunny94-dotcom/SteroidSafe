import { useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  AlertCircle,
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  BookOpen,
  HeartPulse,
  Info,
  ShieldAlert,
  Stethoscope,
} from 'lucide-react';
import { HEALTH_RISKS } from '../data/healthRisks';
import { CAUSES_DATA } from '../data/causes';
import IconRenderer from '../components/IconRenderer';
import Button from '../components/Button';
import { trackVisitedModule } from '../utils/storage';

const HOTSPOT_COLORS = {
  danger: '#DC2626',
  warning: '#D97706',
  info: '#2563EB',
};

const CORE_CAUSES = CAUSES_DATA.filter((c) =>
  ['peer-pressure', 'social-media', 'body-image', 'rapid-results', 'lack-of-info'].includes(c.id)
);

export default function HealthRisks() {
  const [searchParams, setSearchParams] = useSearchParams();
  const requestedId = searchParams.get('category');
  const activeIndex = Math.max(
    0,
    HEALTH_RISKS.findIndex((item) => item.id === requestedId)
  );
  const activeRisk = HEALTH_RISKS[activeIndex];

  useEffect(() => {
    trackVisitedModule('health-risks');
  }, []);

  const selectRisk = (id) => {
    setSearchParams({ category: id }, { replace: true });
  };

  const handlePrev = () => {
    const nextIdx = (activeIndex - 1 + HEALTH_RISKS.length) % HEALTH_RISKS.length;
    selectRisk(HEALTH_RISKS[nextIdx].id);
  };

  const handleNext = () => {
    const nextIdx = (activeIndex + 1) % HEALTH_RISKS.length;
    selectRisk(HEALTH_RISKS[nextIdx].id);
  };

  return (
    <>
      <section className="page-hero">
        <div className="container page-hero-inner">
          <span className="eyebrow">
            <HeartPulse size={14} aria-hidden="true" />
            Module 2 • Health Risks &amp; Awareness
          </span>
          <h1>Health Risks &amp; Steroid Awareness</h1>
          <p>
            Understand what anabolic steroids are, how medical treatment differs from non-medical
            misuse, potential risks across seven body systems, and why misuse happens.
          </p>
        </div>
      </section>

      {/* What Are Anabolic Steroids + Medical vs Misuse */}
      <section className="section section-surface">
        <div className="container">
          <div className="split-grid" style={{ alignItems: 'center', marginBottom: 36 }}>
            <div>
              <span className="eyebrow">
                <BookOpen size={14} aria-hidden="true" />
                Basics
              </span>
              <h2>What are anabolic steroids?</h2>
              <p style={{ marginTop: 12 }}>
                Anabolic-androgenic steroids are synthetic substances related to the natural hormone
                testosterone. <strong>Anabolic</strong> refers to tissue- and muscle-building
                effects, while <strong>androgenic</strong> refers to influences on male sexual
                characteristics.
              </p>
              <p style={{ marginTop: 10 }}>
                They are different from <strong>corticosteroids</strong> (such as asthma inhalers
                or anti-inflammatory creams), which doctors commonly prescribe to reduce swelling
                and calm immune responses.
              </p>
            </div>
            <div className="media-frame">
              <img
                src="/images/medical-awareness.jpg"
                alt="Stethoscope beside notebook and glass of water representing supervised medical care"
              />
            </div>
          </div>

          <div className="grid-2">
            <div className="card">
              <div className="card-icon">
                <Stethoscope size={22} aria-hidden="true" />
              </div>
              <h3>Medical Use (Supervised)</h3>
              <p style={{ marginTop: 8 }}>
                Prescribed by a licensed physician for specific diagnosed conditions (such as
                hormone deficiencies or certain muscle-wasting illnesses) with regulated pharmacy
                quality and ongoing lab monitoring.
              </p>
            </div>

            <div className="card">
              <div className="card-icon danger">
                <AlertTriangle size={22} aria-hidden="true" />
              </div>
              <h3>Non-Medical Misuse (Unsupervised)</h3>
              <p style={{ marginTop: 8 }}>
                Using anabolic steroids without a prescription or clinical oversight to chase rapid
                muscle size or performance—often carrying unverified purity and silent risks to
                heart, liver, hormones, and mood.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Body-System Risk Explorer */}
      <section className="section section-alt">
        <div className="container">
          <div className="section-header">
            <span className="eyebrow">Interactive Explorer</span>
            <h2>Explore potential risks by body system</h2>
            <p>
              Select a category tab or click any glowing marker on the human body diagram to learn
              more. Risks vary by individual, substance, duration, and health history.
            </p>
          </div>

          <div className="risk-category-pills" role="tablist" aria-label="Health risk categories">
            {HEALTH_RISKS.map((risk) => {
              const isSelected = risk.id === activeRisk.id;
              return (
                <button
                  key={risk.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  className={`risk-pill${isSelected ? ' active' : ''}`}
                  onClick={() => selectRisk(risk.id)}
                >
                  <IconRenderer name={risk.icon} size={16} />
                  <span>{risk.shortLabel}</span>
                </button>
              );
            })}
          </div>

          <div className="risk-explorer-grid">
            <div className="body-map-card">
              <h3 style={{ fontSize: '1.05rem', textAlign: 'center', marginBottom: 4 }}>
                Interactive System Map
              </h3>
              <p className="body-map-hint" style={{ marginTop: 0, marginBottom: 10 }}>
                Click any marker to inspect
              </p>

              <div className="body-map-svg-wrap">
                <svg
                  className="body-map-svg"
                  viewBox="0 0 220 380"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  role="img"
                  aria-label="Interactive human body system diagram"
                >
                  <defs>
                    <linearGradient id="bodyFill" x1="110" y1="18" x2="110" y2="360" gradientUnits="userSpaceOnUse">
                      <stop offset="0%" stopColor="var(--color-mint)" />
                      <stop offset="100%" stopColor="var(--bg-surface-alt)" />
                    </linearGradient>
                  </defs>
                  <circle cx="110" cy="48" r="24" fill="url(#bodyFill)" stroke="var(--border-strong)" strokeWidth="2" />
                  <rect x="99" y="72" width="22" height="16" rx="6" fill="url(#bodyFill)" stroke="var(--border-strong)" strokeWidth="1.5" />
                  <path d="M72 94C72 88 84 85 110 85C136 85 148 88 148 94L142 204C142 212 132 220 110 220C88 220 78 212 78 204L72 94Z" fill="url(#bodyFill)" stroke="var(--border-strong)" strokeWidth="2" />
                  <path d="M72 95L48 168C45 177 52 184 58 184C63 184 67 179 69 173L81 124" fill="url(#bodyFill)" stroke="var(--border-strong)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  <path d="M148 95L172 168C175 177 168 184 162 184C157 184 153 179 151 173L139 124" fill="url(#bodyFill)" stroke="var(--border-strong)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  <path d="M84 214L76 346C76 355 84 360 92 360C99 360 103 354 104 346L108 232" fill="url(#bodyFill)" stroke="var(--border-strong)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  <path d="M136 214L144 346C144 355 136 360 128 360C121 360 117 354 116 346L112 232" fill="url(#bodyFill)" stroke="var(--border-strong)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  <path d="M90 126H130" stroke="var(--border-subtle)" strokeWidth="1.2" strokeDasharray="3 3" />
                  <path d="M86 164H134" stroke="var(--border-subtle)" strokeWidth="1.2" strokeDasharray="3 3" />

                  {HEALTH_RISKS.map((risk) => {
                    const isActive = risk.id === activeRisk.id;
                    const color = HOTSPOT_COLORS[risk.badgeType] || '#059669';
                    return (
                      <g
                        key={risk.id}
                        className="body-hotspot"
                        onClick={() => selectRisk(risk.id)}
                        role="button"
                        tabIndex={0}
                        aria-label={`Inspect ${risk.label}`}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter' || e.key === ' ') {
                            e.preventDefault();
                            selectRisk(risk.id);
                          }
                        }}
                      >
                        {isActive && (
                          <circle cx={risk.hotspot.cx} cy={risk.hotspot.cy} r={risk.hotspot.r + 7} fill={color} opacity="0.22" />
                        )}
                        <circle
                          cx={risk.hotspot.cx}
                          cy={risk.hotspot.cy}
                          r={isActive ? risk.hotspot.r + 1.5 : risk.hotspot.r}
                          fill={isActive ? color : '#0F3D2E'}
                          stroke="#FFFFFF"
                          strokeWidth={isActive ? 2.5 : 2}
                        />
                        <circle cx={risk.hotspot.cx} cy={risk.hotspot.cy} r={isActive ? 3.5 : 2.5} fill="#FFFFFF" />
                      </g>
                    );
                  })}
                </svg>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.82rem', color: 'var(--text-muted)', marginTop: 8 }}>
                <span>Selected</span>
                <strong style={{ color: 'var(--text-primary)' }}>
                  {activeIndex + 1} / {HEALTH_RISKS.length} — {activeRisk.shortLabel}
                </strong>
              </div>
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={activeRisk.id}
                className="risk-detail-card"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.22 }}
                role="tabpanel"
              >
                <div className="risk-detail-header">
                  <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
                    <div
                      className={`card-icon ${
                        activeRisk.badgeType === 'danger' ? 'danger' : activeRisk.badgeType === 'info' ? 'info' : 'warning'
                      }`}
                      style={{ marginBottom: 0 }}
                    >
                      <IconRenderer name={activeRisk.icon} size={24} />
                    </div>
                    <div>
                      <span className={`badge badge-${activeRisk.badgeType}`} style={{ marginBottom: 6 }}>
                        {activeRisk.severity}
                      </span>
                      <h2>{activeRisk.label}</h2>
                    </div>
                  </div>
                </div>

                <p style={{ fontSize: '1.02rem', lineHeight: 1.72 }}>{activeRisk.summary}</p>

                <div className="risk-effects-grid">
                  {activeRisk.effects.map((effect) => (
                    <div key={effect.title} className="risk-effect-item">
                      <h4>{effect.title}</h4>
                      <p>{effect.detail}</p>
                    </div>
                  ))}
                </div>

                <div className="disclaimer-banner mint" style={{ marginBottom: 14 }}>
                  <Info size={19} />
                  <div>
                    <strong>Awareness Takeaway</strong>
                    <p>{activeRisk.awarenessNote}</p>
                  </div>
                </div>

                <div className="disclaimer-banner warning">
                  <AlertCircle size={19} />
                  <div>
                    <strong>Individual Variability</strong>
                    <p>{activeRisk.variability}</p>
                  </div>
                </div>

                <div className="risk-nav-footer">
                  <Button variant="secondary" onClick={handlePrev}>
                    <ArrowLeft size={16} />
                    Previous
                  </Button>
                  <Button variant="primary" onClick={handleNext}>
                    Next System
                    <ArrowRight size={16} />
                  </Button>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* Common Causes of Steroid Misuse */}
      <section className="section section-surface">
        <div className="container">
          <div className="section-header">
            <span className="eyebrow">Why Misuse Happens</span>
            <h2>Common causes of steroid misuse</h2>
            <p>Recognizing the social and psychological pressures behind risky choices helps build healthier habits.</p>
          </div>

          <div className="grid-3">
            {CORE_CAUSES.map((cause) => (
              <div key={cause.id} className="card card-hover cause-card">
                <div className="card-icon">
                  <IconRenderer name={cause.icon} size={22} />
                </div>
                <h3>{cause.title}</h3>
                <p style={{ marginTop: 8, fontSize: '0.93rem', flex: 1 }}>{cause.explanation}</p>
                <div className="cause-takeaway">
                  <strong>Key idea:</strong> {cause.awareness}
                </div>
              </div>
            ))}
          </div>

          <div className="disclaimer-banner" style={{ marginTop: 36 }}>
            <ShieldAlert size={20} aria-hidden="true" />
            <p>
              <strong>Educational Disclaimer:</strong> SteroidSafe provides general awareness
              information only. It never provides steroid dosage, cycle, or sourcing instructions,
              and does not replace professional medical advice.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
