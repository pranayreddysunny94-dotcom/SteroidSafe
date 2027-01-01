import { useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Clock,
  ExternalLink,
  Info,
  RefreshCw,
  ShieldCheck,
} from 'lucide-react';
import {
  GOOGLE_FORMS_URLS,
  isConfiguredGoogleFormUrl,
  resolveGoogleFormEmbedUrl,
} from '../config/googleFormsConfig';
import { GOOGLE_FORMS_PRIVACY_POINTS } from '../data/googleForms';
import IconRenderer from './IconRenderer';
import Button from './Button';

export default function GoogleFormEmbed({ form }) {
  const [iframeKey, setIframeKey] = useState(0);
  const [loading, setLoading] = useState(true);

  const urlEntry = GOOGLE_FORMS_URLS[form.id] || {};
  const hasViewUrl = isConfiguredGoogleFormUrl(urlEntry.viewUrl);
  const embedUrl = resolveGoogleFormEmbedUrl(urlEntry.viewUrl, urlEntry.embedUrl);
  const isReady = hasViewUrl || Boolean(embedUrl);

  const openHref = hasViewUrl ? urlEntry.viewUrl.trim() : embedUrl;

  const handleReload = () => {
    setLoading(true);
    setIframeKey((prev) => prev + 1);
  };

  return (
    <div className="gf-view">
      {/* Form Header Card */}
      <div className="card gf-header-card">
        <div className="gf-header-top">
          <div className="card-icon" style={{ marginBottom: 0 }}>
            <IconRenderer name={form.icon} size={24} />
          </div>
          <div style={{ flex: 1 }}>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 8 }}>
              <span className="badge badge-mint">{form.badge}</span>
              <span className="badge badge-info">
                <Clock size={12} aria-hidden="true" />
                Est. {form.estimatedTime}
              </span>
              <span className={`badge ${isReady ? 'badge-success' : 'badge-warning'}`}>
                {isReady ? 'Official Form Connected' : 'Awaiting Form URL'}
              </span>
            </div>
            <h2 style={{ fontSize: '1.6rem' }}>{form.fullTitle}</h2>
            <p style={{ marginTop: 8 }}>{form.shortDescription}</p>
          </div>
        </div>

        <div className="disclaimer-banner mint" style={{ marginTop: 20 }}>
          <Info size={18} aria-hidden="true" />
          <div>
            <strong>Purpose &amp; Data Use</strong>
            <p>{form.purposeNote}</p>
          </div>
        </div>
      </div>

      {/* Embed or Unconfigured State */}
      {isReady ? (
        <div className="card gf-embed-card">
          <div className="gf-embed-toolbar">
            <div>
              <strong>Official Google Form</strong>
              <span>
                Submit your response directly inside Google Forms below. If your browser blocks
                embedding, use the button on the right.
              </span>
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
              {embedUrl && (
                <Button variant="secondary" size="sm" onClick={handleReload}>
                  <RefreshCw size={15} aria-hidden="true" />
                  Reload Embed
                </Button>
              )}
              {openHref && (
                <Button
                  href={openHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  variant="primary"
                  size="sm"
                >
                  Open Form in New Tab
                  <ExternalLink size={15} aria-hidden="true" />
                </Button>
              )}
            </div>
          </div>

          {embedUrl ? (
            <div className="gf-iframe-wrap">
              {loading && (
                <div className="gf-iframe-loading" aria-live="polite">
                  Loading official Google Form&hellip;
                </div>
              )}
              <iframe
                key={iframeKey}
                src={embedUrl}
                title={form.fullTitle}
                className="gf-iframe"
                loading="lazy"
                referrerPolicy="strict-origin-when-cross-origin"
                onLoad={() => setLoading(false)}
              >
                Loading&hellip;
              </iframe>
            </div>
          ) : (
            <div className="disclaimer-banner warning" style={{ marginTop: 16 }}>
              <AlertCircle size={19} aria-hidden="true" />
              <div>
                <strong>Direct Link Available (Short Link)</strong>
                <p>
                  This form is configured with a shortened <code>forms.gle</code> link, which
                  Google prevents from loading inside iframes. Click{' '}
                  <strong>Open Form in New Tab</strong> above to complete it directly on Google
                  Forms, or provide the full <code>viewform?embedded=true</code> embed URL in{' '}
                  <code>src/config/googleFormsConfig.js</code>.
                </p>
              </div>
            </div>
          )}

          <p className="form-hint" style={{ marginTop: 14 }}>
            Note: Confirmation of submission is shown strictly by Google Forms inside the form view
            above or in the new tab—SteroidSafe does not collect or confirm external form responses
            locally.
          </p>
        </div>
      ) : (
        <div className="card gf-placeholder-card">
          <div className="empty-state-icon" style={{ backgroundColor: 'var(--color-warning-bg)', color: 'var(--color-warning)' }}>
            <AlertCircle size={26} aria-hidden="true" />
          </div>
          <h3>Official Google Form URL not configured yet</h3>
          <p style={{ maxWidth: 620, margin: '8px auto 18px' }}>
            To keep submissions genuine, SteroidSafe does not display a simulated form here or use
            invented links. Once you create <strong>{form.fullTitle}</strong> in Google Forms,
            paste its official link into <code>src/config/googleFormsConfig.js</code> (or your
            local <code>.env</code> file):
          </p>

          <div className="gf-config-box">
            <div>
              <span className="badge badge-mint" style={{ marginBottom: 6 }}>
                Config File Constants
              </span>
              <code>{urlEntry.configKey}</code>
              <code>{urlEntry.embedConfigKey}</code>
            </div>
            <div>
              <span className="badge badge-info" style={{ marginBottom: 6 }}>
                Optional .env Variables
              </span>
              <code>{urlEntry.envKey}</code>
              <code>{urlEntry.embedEnvKey}</code>
            </div>
          </div>

          <p className="form-hint" style={{ marginTop: 14 }}>
            See <code>GOOGLE_FORMS_SETUP.md</code> in the project root for the exact questions to
            copy into Google Forms and instructions for getting the official embed link.
          </p>
        </div>
      )}

      {/* Privacy Notice */}
      <div className="card gf-privacy-card">
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 12 }}>
          <ShieldCheck size={20} style={{ color: 'var(--color-emerald)' }} aria-hidden="true" />
          <h3 style={{ fontSize: '1.08rem' }}>Privacy Notice — Google Forms</h3>
        </div>
        <ul className="bullet-list">
          {GOOGLE_FORMS_PRIVACY_POINTS.map((pt) => (
            <li key={pt}>
              <CheckCircle2 size={16} aria-hidden="true" />
              <span>{pt}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Planned Question Blueprint */}
      <div className="card">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 8, marginBottom: 16 }}>
          <h3 style={{ fontSize: '1.15rem' }}>
            Form Blueprint ({form.questions.length} Questions)
          </h3>
          <span className="badge badge-mint">Official Structure Reference</span>
        </div>
        <p style={{ fontSize: '0.9rem', marginBottom: 18 }}>
          Reference outline of the questions designed for this Google Form. Actual responses are
          submitted strictly inside Google Forms once connected.
        </p>

        <div className="gf-blueprint-list">
          {form.questions.map((q) => (
            <div key={q.number} className="gf-blueprint-item">
              <div className="gf-blueprint-head">
                <span className="gf-q-num">{q.number}</span>
                <div style={{ flex: 1 }}>
                  <strong>{q.prompt}</strong>
                  <span className="gf-q-type">{q.type}</span>
                </div>
              </div>
              {q.options.length > 0 && (
                <ul className="gf-q-options">
                  {q.options.map((opt) => (
                    <li key={opt}>{opt}</li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
