import { useEffect } from 'react';
import {
  Activity,
  ArrowRight,
  BookOpen,
  Brain,
  CheckCircle2,
  ClipboardList,
  Compass,
  Dumbbell,
  HeartPulse,
  MessageSquareText,
  Moon,
  Scale,
  ShieldAlert,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Stethoscope,
  TrendingUp,
  UserPlus,
  Users,
  Utensils,
} from 'lucide-react';
import Hero from '../components/Hero';
import FeatureCard from '../components/FeatureCard';
import RiskCard from '../components/RiskCard';
import Button from '../components/Button';
import { HEALTH_RISKS } from '../data/healthRisks';
import { MYTHS_FACTS } from '../data/mythsFacts';
import { trackVisitedModule } from '../utils/storage';

const PREVIEW_RISK_IDS = ['cardiovascular', 'liver', 'hormonal', 'mental'];

export default function Home() {
  useEffect(() => {
    trackVisitedModule('home');
  }, []);

  const previewRisks = HEALTH_RISKS.filter((r) => PREVIEW_RISK_IDS.includes(r.id));
  const previewMyths = MYTHS_FACTS.slice(0, 3);

  return (
    <>
      {/* Section 1: Hero */}
      <Hero />

      {/* Section 2: Awareness Introduction */}
      <section className="section section-surface">
        <div className="container split-grid">
          <div>
            <span className="eyebrow">
              <Compass size={14} aria-hidden="true" />
              Why Steroid Awareness Matters
            </span>
            <h2>Reliable information protects more than physical goals.</h2>
            <p style={{ marginTop: 16, fontSize: '1.03rem' }}>
              SteroidSafe is an educational platform created for college students, gym enthusiasts,
              young adults, athletes, and fitness beginners. Online fitness culture often promotes
              dramatic transformations without explaining the health trade-offs behind unprescribed
              performance-enhancing substances.
            </p>
            <p style={{ marginTop: 14, fontSize: '1.03rem' }}>
              Our goal is straightforward: clarify the difference between supervised medical care
              and misuse, separate evidence from hype, and highlight safe, sustainable fitness
              habits built around training, nutrition, and recovery.
            </p>
            <div style={{ marginTop: 26, display: 'flex', flexWrap: 'wrap', gap: 12 }}>
              <Button to="/about" variant="primary">
                Learn About Steroids
                <ArrowRight size={17} />
              </Button>
              <Button to="/resources" variant="secondary">
                Browse Knowledge Centre
              </Button>
            </div>
          </div>

          <div className="media-frame">
            <img
              src="/images/medical-awareness.jpg"
              alt="Clean healthcare awareness desk with stethoscope, health notebook, and glass of water"
            />
          </div>
        </div>
      </section>

      {/* Section 3: Key Awareness Highlights */}
      <section className="section section-alt">
        <div className="container">
          <div className="section-header">
            <span className="eyebrow">Start Exploring</span>
            <h2>Four pillars of SteroidSafe awareness</h2>
            <p>
              Navigate step-by-step from understanding the basics to challenging myths and building
              your own safe weekly fitness plan.
            </p>
          </div>

          <div className="grid-4">
            <FeatureCard
              icon={BookOpen}
              title="Understand Steroids"
              description="Learn what anabolic steroids are and how supervised medical treatment differs from non-medical misuse."
              to="/about"
              actionLabel="Read guide"
            />
            <FeatureCard
              icon={HeartPulse}
              iconTone="danger"
              title="Know the Health Risks"
              description="Explore potential impacts across the heart, liver, hormones, mood, reproductive health, and developing teens."
              to="/health-risks"
              actionLabel="Open explorer"
            />
            <FeatureCard
              icon={Scale}
              iconTone="warning"
              title="Challenge Misconceptions"
              description="Put 16 common gym and social media statements to the test in our interactive Myth vs Fact challenge."
              to="/myth-fact"
              actionLabel="Start challenge"
            />
            <FeatureCard
              icon={Dumbbell}
              title="Choose Safe Fitness"
              description="Build sustainable strength with balanced nutrition, rest, and an editable weekly activity planner."
              to="/safe-fitness"
              actionLabel="Plan routine"
            />
          </div>
        </div>
      </section>

      {/* Section 4: Health Risk Preview */}
      <section className="section section-surface">
        <div className="container">
          <div className="section-header">
            <span className="eyebrow">Body System Overview</span>
            <h2>Health risks worth understanding clearly</h2>
            <p>
              Potential effects vary across individuals, substances, and duration. Select any
              category below to inspect the full interactive body-system explorer.
            </p>
          </div>

          <div className="grid-4">
            {previewRisks.map((risk) => (
              <RiskCard key={risk.id} risk={risk} />
            ))}
          </div>

          <div style={{ textAlign: 'center', marginTop: 36 }}>
            <Button to="/health-risks" variant="secondary">
              View All 7 Health Categories
              <ArrowRight size={17} />
            </Button>
          </div>
        </div>
      </section>

      {/* Section 5: Why Steroid Misuse Happens */}
      <section className="section section-alt">
        <div className="container">
          <div className="section-header">
            <span className="eyebrow">Understanding the Drivers</span>
            <h2>Why steroid misuse happens</h2>
            <p>
              Misuse rarely starts in isolation. Recognizing the everyday pressures behind risky
              choices is the first step toward making confident, informed decisions.
            </p>
          </div>

          <div className="grid-4">
            <FeatureCard
              icon={Smartphone}
              iconTone="info"
              title="Social Media Influence"
              description="Edited highlight reels and undisclosed enhancements distort what typical natural fitness progress looks like."
              to="/causes"
              actionLabel="Explore causes"
            />
            <FeatureCard
              icon={Users}
              iconTone="warning"
              title="Peer Pressure"
              description="Casual locker-room talk can make unprescribed substances seem routine when friends normalize them."
              to="/causes"
              actionLabel="Explore causes"
            />
            <FeatureCard
              icon={Sparkles}
              iconTone="danger"
              title="Unrealistic Body Expectations"
              description="Constant comparison to extreme physique ideals can fuel body dissatisfaction and impatience."
              to="/causes"
              actionLabel="Explore causes"
            />
            <FeatureCard
              icon={TrendingUp}
              title="Rapid Muscle Growth Desire"
              description="Wanting overnight results often overshadows the value of steady, healthy progression and longevity."
              to="/causes"
              actionLabel="Explore causes"
            />
          </div>
        </div>
      </section>

      {/* Section 6: Myth vs Fact Preview */}
      <section className="section section-surface">
        <div className="container">
          <div className="section-header">
            <span className="eyebrow">Fact-Check Preview</span>
            <h2>Can you spot the myth?</h2>
            <p>
              Misinformation spreads faster than medical science. Here are three statements from our
              interactive Myth vs Fact module.
            </p>
          </div>

          <div className="grid-3">
            {previewMyths.map((item) => (
              <div key={item.id} className="card card-hover myth-preview-card">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8 }}>
                  <span className="badge badge-mint">{item.category}</span>
                  <span className={`badge ${item.answer === 'Fact' ? 'badge-success' : 'badge-danger'}`}>
                    {item.answer}
                  </span>
                </div>
                <h3 style={{ fontSize: '1.08rem', lineHeight: 1.45 }}>
                  &ldquo;{item.statement}&rdquo;
                </h3>
                <p>{item.explanation}</p>
              </div>
            ))}
          </div>

          <div style={{ textAlign: 'center', marginTop: 36 }}>
            <Button to="/myth-fact" variant="primary">
              Launch Full 16-Statement Challenge
              <ArrowRight size={17} />
            </Button>
          </div>
        </div>
      </section>

      {/* Section 7: Safe Fitness Preview */}
      <section className="section section-alt">
        <div className="container split-grid">
          <div className="media-frame">
            <img
              src="/images/safe-nutrition.jpg"
              alt="Balanced whole-food recovery bowl with grains, greens, protein, berries, and water bottle"
            />
          </div>

          <div>
            <span className="eyebrow">Sustainable Performance</span>
            <h2>Safe fitness delivers strength that lasts</h2>
            <p style={{ marginTop: 14, fontSize: '1.02rem' }}>
              Long-term fitness is built through smart consistency—never risky shortcuts. Focus on
              four fundamentals recommended across modern sports and public-health guidance:
            </p>

            <div className="grid-2" style={{ marginTop: 24, gap: 14 }}>
              <div className="card" style={{ padding: 18 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 6 }}>
                  <Activity size={19} style={{ color: 'var(--color-emerald)' }} />
                  <strong style={{ fontFamily: 'var(--font-heading)' }}>Structured Training</strong>
                </div>
                <p style={{ fontSize: '0.88rem' }}>Progressive routines with safe form and realistic pacing.</p>
              </div>
              <div className="card" style={{ padding: 18 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 6 }}>
                  <Utensils size={19} style={{ color: 'var(--color-emerald)' }} />
                  <strong style={{ fontFamily: 'var(--font-heading)' }}>Balanced Nutrition</strong>
                </div>
                <p style={{ fontSize: '0.88rem' }}>Whole foods, protein, carbs, healthy fats, and hydration.</p>
              </div>
              <div className="card" style={{ padding: 18 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 6 }}>
                  <Moon size={19} style={{ color: 'var(--color-emerald)' }} />
                  <strong style={{ fontFamily: 'var(--font-heading)' }}>Recovery &amp; Sleep</strong>
                </div>
                <p style={{ fontSize: '0.88rem' }}>Rest days and sleep cycles that support natural repair.</p>
              </div>
              <div className="card" style={{ padding: 18 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 6 }}>
                  <Stethoscope size={19} style={{ color: 'var(--color-emerald)' }} />
                  <strong style={{ fontFamily: 'var(--font-heading)' }}>Professional Guidance</strong>
                </div>
                <p style={{ fontSize: '0.88rem' }}>Advice from qualified clinicians, dietitians, and coaches.</p>
              </div>
            </div>

            <div style={{ marginTop: 26 }}>
              <Button to="/safe-fitness" variant="primary">
                Open Safe Fitness Planner
                <ArrowRight size={17} />
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Section 8: Awareness Quiz Promotion */}
      <section className="section-sm section-surface">
        <div className="container">
          <div className="disclaimer-banner mint" style={{ padding: '28px 32px', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap' }}>
            <div style={{ display: 'flex', gap: 16, alignItems: 'flex-start', maxWidth: 680 }}>
              <ShieldCheck size={28} aria-hidden="true" />
              <div>
                <h3 style={{ fontSize: '1.3rem', marginBottom: 4 }}>Ready to test your steroid awareness?</h3>
                <p>
                  Choose Beginner, Intermediate, or Advanced levels across 24 curated questions,
                  review instant medical-science explanations, track scores locally on your
                  dashboard, and generate a browser-based participation certificate.
                </p>
              </div>
            </div>
            <Button to="/quiz" variant="emerald" size="lg">
              Take the Awareness Quiz
              <ArrowRight size={18} />
            </Button>
          </div>
        </div>
      </section>

      {/* Google Forms Participation Preview */}
      <section className="section section-alt">
        <div className="container">
          <div className="section-header">
            <span className="eyebrow">Get Involved</span>
            <h2>Participate via official Google Forms</h2>
            <p>
              Contribute to steroid-awareness learning through three separate Google Forms hosted
              externally—never simulated inside local storage.
            </p>
          </div>

          <div className="grid-3">
            <FeatureCard
              icon={ClipboardList}
              title="Awareness Survey"
              description="Share your current knowledge about steroid misuse, health risks, and fitness information sources."
              to="/participate/survey"
              actionLabel="Open survey"
            />
            <FeatureCard
              icon={UserPlus}
              iconTone="info"
              title="User Registration"
              description="Register voluntary interest in SteroidSafe awareness activities with privacy-minded optional fields."
              to="/participate/register"
              actionLabel="Open registration"
            />
            <FeatureCard
              icon={MessageSquareText}
              iconTone="warning"
              title="Website Feedback"
              description="Rate usability and educational value or suggest improvements for future SteroidSafe updates."
              to="/participate/feedback"
              actionLabel="Open feedback form"
            />
          </div>
        </div>
      </section>

      {/* Section 9: Final CTA */}
      <section className="section section-surface">
        <div className="container">
          <div className="cta-banner">
            <div>
              <span
                className="badge"
                style={{
                  backgroundColor: 'rgba(110, 231, 183, 0.16)',
                  color: '#6EE7B7',
                  marginBottom: 14,
                }}
              >
                <CheckCircle2 size={14} />
                Train Smart. Stay Strong. Protect Your Health.
              </span>
              <h2>Your Fitness Journey Should Protect Your Health.</h2>
              <p>
                Explore practical workout planning, balanced nutrition fundamentals, and reliable
                health resources—all in one interactive platform.
              </p>
            </div>
            <div className="cta-banner-actions">
              <Button to="/safe-fitness" variant="emerald" size="lg">
                Explore Safe Fitness
                <ArrowRight size={18} />
              </Button>
              <Button to="/dashboard" variant="outline-light" size="lg">
                View Local Dashboard
              </Button>
            </div>
          </div>

          <div style={{ marginTop: 28 }} className="disclaimer-banner">
            <ShieldAlert size={20} aria-hidden="true" />
            <div>
              <strong>Educational Notice:</strong>{' '}
              <p style={{ display: 'inline' }}>
                SteroidSafe provides educational awareness content only. It does not diagnose
                medical conditions, recommend steroid use, or replace professional medical advice.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
