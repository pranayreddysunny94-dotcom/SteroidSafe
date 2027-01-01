import { useEffect } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  GraduationCap,
  HeartHandshake,
  Info,
  ShieldCheck,
  Stethoscope,
  Users,
} from 'lucide-react';
import Button from '../components/Button';
import { trackVisitedModule } from '../utils/storage';

const WHO_NEEDS_AWARENESS = [
  {
    title: 'College Students & Young Adults',
    desc: 'Navigating campus gyms, social media ideals, and newfound independence around health choices.',
  },
  {
    title: 'Gym Enthusiasts & Beginners',
    desc: 'Starting strength training and seeking clear expectations about realistic natural progress.',
  },
  {
    title: 'Student & Amateur Athletes',
    desc: 'Facing competitive pressure while balancing performance, fairness, and long-term well-being.',
  },
  {
    title: 'Coaches, Parents & Educators',
    desc: 'Supporting open, informed, non-judgmental conversations with young people who train.',
  },
];

export default function About() {
  useEffect(() => {
    trackVisitedModule('about');
  }, []);

  return (
    <>
      <section className="page-hero">
        <div className="container page-hero-inner">
          <span className="eyebrow">
            <BookOpen size={14} aria-hidden="true" />
            Educational Foundation
          </span>
          <h1>About Anabolic Steroid Abuse</h1>
          <p>
            Understanding what anabolic steroids are—and distinguishing legitimate medical
            treatment from non-medical misuse—is essential for making safe, informed fitness
            decisions.
          </p>
        </div>
      </section>

      <section className="section section-surface">
        <div className="container split-grid">
          <div>
            <h2>What are anabolic steroids?</h2>
            <p style={{ marginTop: 14 }}>
              Anabolic-androgenic steroids (often shortened to &ldquo;anabolic steroids&rdquo;) are
              synthetic substances chemically related to the natural hormone testosterone. The term{' '}
              <strong>anabolic</strong> refers to tissue- and muscle-building effects, while{' '}
              <strong>androgenic</strong> refers to influences on male sexual characteristics.
            </p>
            <p style={{ marginTop: 12 }}>
              They are distinct from <strong>corticosteroids</strong>—medications such as asthma
              inhalers or anti-inflammatory creams commonly prescribed to calm immune responses and
              swelling. Understanding this difference prevents unnecessary confusion around
              everyday prescribed medicines.
            </p>
            <div className="disclaimer-banner mint" style={{ marginTop: 22 }}>
              <Info size={19} />
              <p>
                <strong>Educational Scope:</strong> SteroidSafe never provides dosage, cycle,
                sourcing, or administration instructions. Our content focuses strictly on health
                literacy and safe fitness awareness.
              </p>
            </div>
          </div>

          <div className="media-frame">
            <img
              src="/images/medical-awareness.jpg"
              alt="Stethoscope beside notebook and glass of water symbolizing medical supervision"
            />
          </div>
        </div>
      </section>

      <section className="section section-alt">
        <div className="container">
          <div className="grid-2">
            <div className="card">
              <div className="card-icon">
                <Stethoscope size={22} />
              </div>
              <h3>Medical Applications (Supervised)</h3>
              <p style={{ marginTop: 8 }}>
                Under strict physician oversight, specific androgen therapies or anabolic agents may
                be legally prescribed for clearly diagnosed health conditions, such as:
              </p>
              <ul className="bullet-list">
                <li>
                  <CheckCircle2 size={17} />
                  <span>Diagnosed hormone deficiencies or delayed puberty under specialist care.</span>
                </li>
                <li>
                  <CheckCircle2 size={17} />
                  <span>Certain muscle-wasting conditions associated with chronic illness.</span>
                </li>
                <li>
                  <CheckCircle2 size={17} />
                  <span>Specific rare anemias or bone-related medical disorders where indicated.</span>
                </li>
              </ul>
            </div>

            <div className="card">
              <div className="card-icon danger">
                <AlertTriangle size={22} />
              </div>
              <h3>Non-Medical Misuse (Unsupervised)</h3>
              <p style={{ marginTop: 8 }}>
                Misuse occurs when anabolic steroids are taken without a valid medical diagnosis,
                prescription, or clinical monitoring—often motivated by appearance or athletic
                shortcut expectations.
              </p>
              <ul className="bullet-list">
                <li>
                  <AlertTriangle size={17} style={{ color: 'var(--color-danger)' }} />
                  <span>Exposure to unverified, counterfeit, or contaminated products.</span>
                </li>
                <li>
                  <AlertTriangle size={17} style={{ color: 'var(--color-danger)' }} />
                  <span>No baseline health checks or laboratory monitoring for organ strain.</span>
                </li>
                <li>
                  <AlertTriangle size={17} style={{ color: 'var(--color-danger)' }} />
                  <span>Potential cardiovascular, liver, hormonal, reproductive, and mood risks.</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="section section-surface">
        <div className="container">
          <div className="section-header">
            <span className="eyebrow">Key Distinction</span>
            <h2>Supervised medical treatment vs. unsupervised use</h2>
            <p>
              Context and medical oversight make a profound difference in safety, monitoring, and
              patient outcomes.
            </p>
          </div>

          <div className="comparison-table-wrap">
            <table className="comparison-table">
              <thead>
                <tr>
                  <th>Aspect</th>
                  <th>Supervised Medical Treatment</th>
                  <th>Unsupervised Non-Medical Misuse</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><strong>Purpose</strong></td>
                  <td>Treating a clinically diagnosed health condition.</td>
                  <td>Chasing rapid muscle size, physique ideals, or athletic edge.</td>
                </tr>
                <tr>
                  <td><strong>Source &amp; Quality</strong></td>
                  <td>Dispensed through regulated pharmacies with verified ingredients.</td>
                  <td>Often obtained outside regulated channels with uncertain purity.</td>
                </tr>
                <tr>
                  <td><strong>Oversight</strong></td>
                  <td>Ongoing monitoring by a licensed physician evaluating risks and benefits.</td>
                  <td>No clinical monitoring; often guided by rumors or online anecdotes.</td>
                </tr>
                <tr>
                  <td><strong>Risk Management</strong></td>
                  <td>Adjustments made promptly using lab results and medical judgment.</td>
                  <td>Silent changes in heart, liver, or hormones may go unnoticed.</td>
                </tr>
                <tr>
                  <td><strong>Legal &amp; Sport Status</strong></td>
                  <td>Authorized by prescription (sport exemptions require formal approval).</td>
                  <td>Restricted/controlled in many regions and prohibited in competitive sports.</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="section section-alt">
        <div className="container">
          <div className="grid-2">
            <div className="card">
              <div className="card-icon warning">
                <Users size={22} />
              </div>
              <h3>Why people misuse steroids</h3>
              <p style={{ marginTop: 8 }}>
                Misuse is rarely just about vanity. Common influences include impatience for rapid
                physical change, social media comparisons, peer pressure in fitness spaces, sports
                competition stress, and misleading marketing that hides potential downsides.
              </p>
              <Button to="/causes" variant="secondary" size="sm" style={{ marginTop: 18 }}>
                Explore Causes &amp; Risk Factors
                <ArrowRight size={15} />
              </Button>
            </div>

            <div className="card">
              <div className="card-icon info">
                <HeartHandshake size={22} />
              </div>
              <h3>Why awareness &amp; honesty matter</h3>
              <p style={{ marginTop: 8 }}>
                Accurate, judgment-free education helps young people ask better questions, protect
                their developing health, and support friends who may feel pressured—while reinforcing
                that safe natural training works.
              </p>
              <Button to="/myth-fact" variant="secondary" size="sm" style={{ marginTop: 18 }}>
                Challenge Common Misconceptions
                <ArrowRight size={15} />
              </Button>
            </div>
          </div>

          <div style={{ marginTop: 48 }}>
            <div className="section-header" style={{ marginBottom: 32 }}>
              <span className="eyebrow">
                <GraduationCap size={14} />
                Who Should Understand These Risks
              </span>
              <h2>Awareness benefits the entire fitness community</h2>
            </div>

            <div className="grid-4">
              {WHO_NEEDS_AWARENESS.map((item) => (
                <div key={item.title} className="card">
                  <h3 style={{ fontSize: '1.05rem', marginBottom: 8 }}>{item.title}</h3>
                  <p style={{ fontSize: '0.9rem' }}>{item.desc}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="disclaimer-banner warning" style={{ marginTop: 38 }}>
            <ShieldCheck size={20} />
            <div>
              <strong>Medical Disclaimer:</strong>{' '}
              <p style={{ display: 'inline' }}>
                This information is strictly educational and general. Potential risks vary between
                individuals and substances. If you have personal questions about steroid use,
                side effects, or prescribed medications, please consult a qualified healthcare
                professional.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
