import { useEffect } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  ClipboardList,
  Clock,
  ExternalLink,
  Info,
  ShieldCheck,
} from 'lucide-react';
import {
  GOOGLE_FORMS_DEFINITIONS,
  GOOGLE_FORMS_PRIVACY_POINTS,
} from '../data/googleForms';
import {
  GOOGLE_FORMS_URLS,
  isConfiguredGoogleFormUrl,
  resolveGoogleFormEmbedUrl,
} from '../config/googleFormsConfig';
import IconRenderer from '../components/IconRenderer';
import Button from '../components/Button';
import { trackVisitedModule } from '../utils/storage';

export default function Participate() {
  useEffect(() => {
    trackVisitedModule('participate');
  }, []);

  const configuredCount = GOOGLE_FORMS_DEFINITIONS.filter((form) => {
    const entry = GOOGLE_FORMS_URLS[form.id] || {};
    return (
      isConfiguredGoogleFormUrl(entry.viewUrl) ||
      Boolean(resolveGoogleFormEmbedUrl(entry.viewUrl, entry.embedUrl))
    );
  }).length;

  return (
    <>
      <section className="page-hero">
        <div className="container page-hero-inner">
          <span className="eyebrow">
            <ClipboardList size={14} aria-hidden="true" />
            Google Forms Participation Hub
          </span>
          <h1>Participate with SteroidSafe</h1>
          <p>
            Share your awareness level, register your interest in educational activities, or send
            feedback on the platform through three separate official Google Forms.
          </p>
        </div>
      </section>

      <section className="section section-alt">
        <div className="container">
          <div className="disclaimer-banner mint" style={{ marginBottom: 32 }}>
            <Info size={19} aria-hidden="true" />
            <div>
              <strong>
                Form Integration Status: {configuredCount} of {GOOGLE_FORMS_DEFINITIONS.length}{' '}
                configured
              </strong>
              <p>
                Real form responses are handled directly by Google Forms—never simulated locally.
                {configuredCount < GOOGLE_FORMS_DEFINITIONS.length &&
                  ' Replace the placeholder URLs in src/config/googleFormsConfig.js (or .env) with your official Google Form links to activate live embeds.'}
              </p>
            </div>
          </div>

          <div className="grid-3">
            {GOOGLE_FORMS_DEFINITIONS.map((form) => {
              const entry = GOOGLE_FORMS_URLS[form.id] || {};
              const hasView = isConfiguredGoogleFormUrl(entry.viewUrl);
              const embedUrl = resolveGoogleFormEmbedUrl(entry.viewUrl, entry.embedUrl);
              const isConfigured = hasView || Boolean(embedUrl);

              return (
                <div key={form.id} className="card card-hover feature-card">
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'flex-start',
                      gap: 10,
                      marginBottom: 16,
                    }}
                  >
                    <div className="card-icon" style={{ marginBottom: 0 }}>
                      <IconRenderer name={form.icon} size={23} />
                    </div>
                    <span className={`badge ${isConfigured ? 'badge-success' : 'badge-warning'}`}>
                      {isConfigured ? 'Ready' : 'Setup Pending'}
                    </span>
                  </div>

                  <span
                    style={{
                      fontSize: '0.78rem',
                      fontWeight: 700,
                      color: 'var(--color-emerald)',
                      textTransform: 'uppercase',
                      letterSpacing: '0.05em',
                      marginBottom: 6,
                    }}
                  >
                    {form.badge}
                  </span>
                  <h3>{form.title}</h3>
                  <p style={{ marginTop: 8 }}>{form.shortDescription}</p>

                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: 12,
                      marginTop: 16,
                      fontSize: '0.84rem',
                      color: 'var(--text-muted)',
                      fontWeight: 500,
                    }}
                  >
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
                      <Clock size={14} aria-hidden="true" />
                      {form.estimatedTime}
                    </span>
                    <span>&bull;</span>
                    <span>{form.questions.length} questions</span>
                  </div>

                  <div style={{ display: 'flex', flexDirection: 'column', gap: 8, marginTop: 20 }}>
                    <Button to={form.route} variant="primary" style={{ width: '100%' }}>
                      Open Form
                      <ArrowRight size={16} aria-hidden="true" />
                    </Button>
                    {hasView && (
                      <Button
                        href={entry.viewUrl.trim()}
                        target="_blank"
                        rel="noopener noreferrer"
                        variant="secondary"
                        size="sm"
                        style={{ width: '100%' }}
                      >
                        Open on Google Forms
                        <ExternalLink size={14} aria-hidden="true" />
                      </Button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section section-surface">
        <div className="container">
          <div className="grid-2" style={{ alignItems: 'start' }}>
            <div className="card">
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 14 }}>
                <ShieldCheck size={22} style={{ color: 'var(--color-emerald)' }} aria-hidden="true" />
                <h2 style={{ fontSize: '1.35rem' }}>Privacy Notice</h2>
              </div>
              <ul className="bullet-list">
                {GOOGLE_FORMS_PRIVACY_POINTS.map((point) => (
                  <li key={point}>
                    <CheckCircle2 size={17} aria-hidden="true" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="card">
              <h2 style={{ fontSize: '1.35rem', marginBottom: 12 }}>
                Google Forms vs. Local Demo Tools
              </h2>
              <p style={{ fontSize: '0.94rem', marginBottom: 14 }}>
                SteroidSafe clearly separates browser-local interactive learning from external
                Google Forms submissions:
              </p>
              <ul className="bullet-list">
                <li>
                  <CheckCircle2 size={17} aria-hidden="true" />
                  <span>
                    <strong>Participate (Google Forms):</strong> Official external forms hosted and
                    managed by Google for real survey, registration, and feedback collection.
                  </span>
                </li>
                <li>
                  <CheckCircle2 size={17} aria-hidden="true" />
                  <span>
                    <strong>Quiz, Planner, Dashboard &amp; Local Feedback:</strong> Stored strictly
                    in your browser&rsquo;s <code>LocalStorage</code> and never sent anywhere.
                  </span>
                </li>
              </ul>
              <div style={{ marginTop: 18 }}>
                <Button to="/feedback" variant="secondary" size="sm">
                  View Local Feedback Demo
                  <ArrowRight size={15} aria-hidden="true" />
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
