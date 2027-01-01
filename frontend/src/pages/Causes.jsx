import { useEffect } from 'react';
import { ArrowRight, CheckCircle2, Compass, ShieldCheck } from 'lucide-react';
import { CAUSES_DATA, PROTECTIVE_STRATEGIES } from '../data/causes';
import IconRenderer from '../components/IconRenderer';
import Button from '../components/Button';
import { trackVisitedModule } from '../utils/storage';

export default function Causes() {
  useEffect(() => {
    trackVisitedModule('causes');
  }, []);

  return (
    <>
      <section className="page-hero">
        <div className="container page-hero-inner">
          <span className="eyebrow">
            <Compass size={14} aria-hidden="true" />
            Behavioral &amp; Social Drivers
          </span>
          <h1>Causes and Risk Factors</h1>
          <p>
            Understanding why people consider anabolic steroids helps replace stigma with
            awareness. Most decisions are shaped by a mix of social expectations, misleading advice,
            and pressure for rapid results.
          </p>
        </div>
      </section>

      <section className="section section-alt">
        <div className="container">
          <div className="grid-3">
            {CAUSES_DATA.map((cause) => (
              <div key={cause.id} className="card card-hover cause-card">
                <span className="cause-number">Factor {cause.number}</span>
                <div className="card-icon">
                  <IconRenderer name={cause.icon} size={22} />
                </div>
                <h3>{cause.title}</h3>
                <p style={{ marginTop: 10, fontSize: '0.94rem', flex: 1 }}>{cause.explanation}</p>
                <div className="cause-takeaway">
                  <strong>Awareness takeaway:</strong> {cause.awareness}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-surface">
        <div className="container">
          <div className="section-header">
            <span className="eyebrow">
              <ShieldCheck size={14} />
              Reducing Risky Decisions
            </span>
            <h2>How education empowers healthier choices</h2>
            <p>
              Informed decision-making doesn&rsquo;t rely on willpower alone—it relies on critical
              thinking, trustworthy sources, and supportive communities.
            </p>
          </div>

          <div className="grid-4">
            {PROTECTIVE_STRATEGIES.map((item) => (
              <div key={item.title} className="card">
                <CheckCircle2
                  size={22}
                  style={{ color: 'var(--color-emerald)', marginBottom: 12 }}
                  aria-hidden="true"
                />
                <h3 style={{ fontSize: '1.08rem', marginBottom: 8 }}>{item.title}</h3>
                <p style={{ fontSize: '0.92rem' }}>{item.detail}</p>
              </div>
            ))}
          </div>

          <div style={{ textAlign: 'center', marginTop: 40, display: 'flex', justifyContent: 'center', gap: 14, flexWrap: 'wrap' }}>
            <Button to="/myth-fact" variant="primary">
              Test Myths vs Facts
              <ArrowRight size={17} />
            </Button>
            <Button to="/safe-fitness" variant="secondary">
              Explore Safe Fitness
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
