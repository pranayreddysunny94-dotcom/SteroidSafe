import { useEffect } from 'react';
import {
  ArrowRight,
  BookOpen,
  ClipboardCheck,
  Dumbbell,
  ShieldAlert,
  ShieldCheck,
} from 'lucide-react';
import Hero from '../components/Hero';
import FeatureCard from '../components/FeatureCard';
import Button from '../components/Button';
import { trackVisitedModule } from '../utils/storage';

export default function Home() {
  useEffect(() => {
    trackVisitedModule('home');
  }, []);

  return (
    <>
      {/* 1. Hero */}
      <Hero />

      {/* 2. Quick Module Overview */}
      <section className="section-sm section-surface">
        <div className="container">
          <div className="section-header" style={{ marginBottom: 32 }}>
            <span className="eyebrow">Explore SteroidSafe</span>
            <h2>Everything you need in one place</h2>
          </div>

          <div className="grid-4">
            <FeatureCard
              icon={BookOpen}
              title="Health Risks"
              description="Body-system risks, medical use vs. misuse, and key causes."
              to="/health-risks"
              actionLabel="Explore"
            />
            <FeatureCard
              icon={ClipboardCheck}
              iconTone="info"
              title="Awareness Quiz"
              description="10 quick questions with instant explanations and saved history."
              to="/quiz"
              actionLabel="Start quiz"
            />
            <FeatureCard
              icon={Dumbbell}
              title="Safe Fitness"
              description="Training, nutrition, recovery, Do's & Don'ts, and a sample routine."
              to="/safe-fitness"
              actionLabel="View guide"
            />
            <FeatureCard
              icon={ShieldCheck}
              iconTone="warning"
              title="Participate"
              description="Complete awareness surveys or register your account."
              to="/participate"
              actionLabel="Open forms"
            />
          </div>
        </div>
      </section>

      {/* 3. Short Why Awareness Matters */}
      <section className="section-sm section-alt">
        <div className="container split-grid">
          <div>
            <span className="eyebrow">Why It Matters</span>
            <h2>Informed fitness beats risky shortcuts</h2>
            <p style={{ marginTop: 12, fontSize: '1.02rem' }}>
              Social media hype and peer pressure often hide the health trade-offs of unprescribed
              steroids. SteroidSafe gives students and gym-goers clear facts and safer habits.
            </p>
            <div style={{ marginTop: 22, display: 'flex', flexWrap: 'wrap', gap: 12 }}>
              <Button to="/health-risks" variant="primary">
                Learn the Risks
                <ArrowRight size={17} />
              </Button>
              <Button to="/register" variant="secondary">
                Create Account
              </Button>
            </div>
          </div>

          <div className="media-frame">
            <img
              src="/images/safe-nutrition.jpg"
              alt="Balanced whole-food recovery meal with greens, grains, protein, and water"
            />
          </div>
        </div>
      </section>

      {/* 4. Quiz CTA + Concise Disclaimer */}
      <section className="section-sm section-surface">
        <div className="container">
          <div className="cta-banner" style={{ padding: '40px 42px' }}>
            <div>
              <h2>Ready to Test Your Knowledge?</h2>
              <p>Take our 10-question quiz and get instant explanations.</p>
            </div>
            <div className="cta-banner-actions">
              <Button to="/quiz" variant="emerald" size="lg">
                Take Awareness Quiz
                <ArrowRight size={18} />
              </Button>
            </div>
          </div>

          <div className="disclaimer-banner" style={{ marginTop: 22 }}>
            <ShieldAlert size={19} aria-hidden="true" />
            <p>
              <strong>Educational Only:</strong> SteroidSafe does not diagnose conditions, prescribe
              diets or medications, or replace professional medical advice.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
