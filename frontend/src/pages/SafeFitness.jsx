import { useEffect } from 'react';
import {
  CalendarDays,
  CheckCircle2,
  Dumbbell,
  Info,
  Moon,
  Utensils,
  XCircle,
} from 'lucide-react';
import { SAFE_FITNESS_DONTS, SAFE_FITNESS_DOS } from '../data/resources';
import { trackVisitedModule } from '../utils/storage';

const SAMPLE_WEEKLY_ROUTINE = [
  { day: 'Monday', focus: 'Full-Body Strength', detail: 'Light-to-moderate compound movements focusing on controlled form (40–45 min).' },
  { day: 'Tuesday', focus: 'Cardio & Core', detail: 'Brisk walking, cycling, or jogging plus gentle core stability work (30–35 min).' },
  { day: 'Wednesday', focus: 'Mobility & Rest', detail: 'Light stretching, posture drills, hydration, and active recovery (20 min).' },
  { day: 'Thursday', focus: 'Full-Body Strength', detail: 'Repeat balanced movements with steady pacing and full rest between sets (40–45 min).' },
  { day: 'Friday', focus: 'Light Cardio', detail: 'Moderate aerobic activity to support heart health and stamina (30 min).' },
  { day: 'Saturday', focus: 'Active Fun / Sport', detail: 'Swimming, hiking, badminton, or recreational play you genuinely enjoy.' },
  { day: 'Sunday', focus: 'Full Rest & Recovery', detail: 'Prioritize quality sleep, balanced meals, and resetting for the week ahead.' },
];

export default function SafeFitness() {
  useEffect(() => {
    trackVisitedModule('safe-fitness');
  }, []);

  return (
    <>
      <section className="page-hero">
        <div className="container page-hero-inner">
          <span className="eyebrow">
            <Dumbbell size={14} aria-hidden="true" />
            Module 4 • Safe Fitness Education
          </span>
          <h1>Safe Fitness Practices</h1>
          <p>
            Build lasting strength and energy through structured training, balanced whole-food
            nutrition, adequate recovery, and realistic habits—no risky shortcuts required.
          </p>
        </div>
      </section>

      {/* Three Pillars */}
      <section className="section section-surface">
        <div className="container">
          <div className="grid-3">
            <div className="card">
              <div className="card-icon">
                <Dumbbell size={23} aria-hidden="true" />
              </div>
              <h3>Training</h3>
              <ul className="bullet-list">
                <li><CheckCircle2 size={16} /><span>Structured exercise balancing strength, cardio, and mobility.</span></li>
                <li><CheckCircle2 size={16} /><span>Consistency across months beats exhausting short-term extremes.</span></li>
                <li><CheckCircle2 size={16} /><span>Proper exercise technique protects joints and long-term health.</span></li>
                <li><CheckCircle2 size={16} /><span>Realistic goals focused on progress, stamina, and confidence.</span></li>
              </ul>
            </div>

            <div className="card">
              <div className="card-icon info">
                <Utensils size={23} aria-hidden="true" />
              </div>
              <h3>Nutrition</h3>
              <ul className="bullet-list">
                <li><CheckCircle2 size={16} /><span>Balanced nutrition built on whole, everyday foods.</span></li>
                <li><CheckCircle2 size={16} /><span>Protein sources: beans, lentils, eggs, fish, poultry, dairy, tofu.</span></li>
                <li><CheckCircle2 size={16} /><span>Carbohydrates &amp; healthy fats for steady energy and hormone balance.</span></li>
                <li><CheckCircle2 size={16} /><span>Hydration before, during, and after every workout.</span></li>
              </ul>
            </div>

            <div className="card">
              <div className="card-icon warning">
                <Moon size={23} aria-hidden="true" />
              </div>
              <h3>Recovery</h3>
              <ul className="bullet-list">
                <li><CheckCircle2 size={16} /><span>Adequate sleep drives natural tissue repair and mood stability.</span></li>
                <li><CheckCircle2 size={16} /><span>Scheduled rest days allow muscles and tendons to adapt safely.</span></li>
                <li><CheckCircle2 size={16} /><span>Recovery is when your body actually grows stronger.</span></li>
                <li><CheckCircle2 size={16} /><span>Avoiding overtraining lowers injury and burnout risk.</span></li>
              </ul>
            </div>
          </div>

          <div className="split-grid" style={{ marginTop: 42, alignItems: 'center' }}>
            <div className="media-frame">
              <img
                src="/images/safe-nutrition.jpg"
                alt="Balanced whole-food recovery meal with grains, leafy greens, protein, berries, and water"
              />
            </div>
            <div>
              <h2>Fueling progress safely</h2>
              <p style={{ marginTop: 12 }}>
                Every individual has different energy, medical, and nutritional needs. Eating a
                varied, balanced diet alongside consistent hydration and sleep supports sustainable
                performance far better than unverified supplements or shortcuts.
              </p>
              <div className="disclaimer-banner mint" style={{ marginTop: 18 }}>
                <Info size={18} aria-hidden="true" />
                <p>
                  This content is educational only and does not provide personalized medical or
                  dietary prescriptions. Consult a qualified doctor or registered dietitian for
                  tailored plans.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Do's and Don'ts */}
      <section className="section section-alt">
        <div className="container">
          <div className="section-header">
            <span className="eyebrow">Simple Comparison</span>
            <h2>Do&rsquo;s and Don&rsquo;ts of safe fitness</h2>
          </div>

          <div className="dodont-grid">
            <div className="dodont-card do">
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 14 }}>
                <CheckCircle2 size={24} style={{ color: 'var(--color-emerald)' }} />
                <h3>Do</h3>
              </div>
              <ul className="bullet-list">
                {SAFE_FITNESS_DOS.map((text) => (
                  <li key={text}>
                    <CheckCircle2 size={17} style={{ color: 'var(--color-emerald)' }} />
                    <span>{text}</span>
                  </li>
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
                  <li key={text}>
                    <XCircle size={17} style={{ color: 'var(--color-danger)' }} />
                    <span>{text}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Sample Beginner Weekly Routine */}
      <section className="section section-surface">
        <div className="container">
          <div className="section-header">
            <span className="eyebrow">
              <CalendarDays size={14} aria-hidden="true" />
              Sample Schedule
            </span>
            <h2>Beginner-friendly weekly fitness routine</h2>
            <p>
              A simple, balanced example showing how exercise, cardio, mobility, and full rest work
              together safely. Always adjust intensity to your own comfort and fitness level.
            </p>
          </div>

          <div className="comparison-table-wrap">
            <table className="comparison-table">
              <thead>
                <tr>
                  <th>Day</th>
                  <th>Focus</th>
                  <th>Activity Suggestion</th>
                </tr>
              </thead>
              <tbody>
                {SAMPLE_WEEKLY_ROUTINE.map((row) => (
                  <tr key={row.day}>
                    <td><strong>{row.day}</strong></td>
                    <td><span className="badge badge-mint">{row.focus}</span></td>
                    <td>{row.detail}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </>
  );
}
