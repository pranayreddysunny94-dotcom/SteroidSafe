import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { GOOGLE_FORMS_DEFINITIONS } from '../data/googleForms';
import GoogleFormEmbed from '../components/GoogleFormEmbed';
import IconRenderer from '../components/IconRenderer';
import { trackVisitedModule } from '../utils/storage';

export default function ParticipateForm({ formId }) {
  const form =
    GOOGLE_FORMS_DEFINITIONS.find((f) => f.id === formId) ||
    GOOGLE_FORMS_DEFINITIONS[0];

  useEffect(() => {
    trackVisitedModule(`participate-${form.id}`);
  }, [form.id]);

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <Link
            to="/participate"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 7,
              fontSize: '0.88rem',
              fontWeight: 600,
              color: 'var(--color-emerald)',
              marginBottom: 16,
            }}
          >
            <ArrowLeft size={16} aria-hidden="true" />
            Back to All Google Forms
          </Link>

          <div className="page-hero-inner">
            <span className="eyebrow">{form.badge}</span>
            <h1>{form.fullTitle}</h1>
            <p>{form.shortDescription}</p>
          </div>

          <div className="tab-bar" style={{ marginTop: 24, marginBottom: 0 }}>
            {GOOGLE_FORMS_DEFINITIONS.map((item) => (
              <Link
                key={item.id}
                to={item.route}
                className={`tab-btn${item.id === form.id ? ' active' : ''}`}
              >
                <IconRenderer name={item.icon} size={15} />
                {item.title}
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-alt">
        <div className="container" style={{ maxWidth: 960 }}>
          <GoogleFormEmbed form={form} />
        </div>
      </section>
    </>
  );
}
