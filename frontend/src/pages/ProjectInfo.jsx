import { useEffect } from 'react';
import {
  AlertTriangle,
  ArrowDown,
  CheckCircle2,
  Code2,
  Cpu,
  Database,
  Info,
  Layers,
  ShieldCheck,
  Target,
} from 'lucide-react';
import { trackVisitedModule } from '../utils/storage';

const TECH_STACK = [
  {
    name: 'React 18 + Vite',
    role: 'Component-driven UI architecture, modular state management, and fast bundling.',
  },
  {
    name: 'React Router DOM',
    role: 'Client-side routing across all 12 educational modules with active link highlights and 404 fallback.',
  },
  {
    name: 'Lucide React',
    role: 'Crisp, consistent healthcare and UI iconography supporting accessible visual hierarchy.',
  },
  {
    name: 'Recharts',
    role: 'Responsive bar, line, and donut visualizations driven by real browser LocalStorage data.',
  },
  {
    name: 'Framer Motion',
    role: 'Subtle, purposeful transitions for interactive health cards, tabs, accordions, and menus.',
  },
  {
    name: 'React Hook Form',
    role: 'Structured form validation and accessible error messaging on the Feedback module.',
  },
  {
    name: 'jsPDF',
    role: 'Browser-side generation of educational quiz participation PDF certificates.',
  },
  {
    name: 'LocalStorage & CSS3',
    role: 'Persistent client-side storage paired with custom CSS variables for light and dark themes.',
  },
];

const ARCHITECTURE_LAYERS = [
  {
    title: 'React Components',
    desc: 'Reusable UI building blocks: Navbar, Footer, Hero, Cards, Accordion, SearchBar, ThemeToggle',
  },
  {
    title: 'Pages and Modules',
    desc: '12 routed views including Home, Health Risk Explorer, Myth vs Fact, Quiz, Planner, Dashboard & Resources',
  },
  {
    title: 'JavaScript Logic & Static Datasets',
    desc: 'Quiz evaluation, scoring helpers, PDF certificate generator, search indexing & curated educational data',
  },
  {
    title: 'Browser LocalStorage',
    desc: 'Client-side persistence for quiz history, fitness plans, feedback entries, theme & visited progress',
  },
  {
    title: 'User Interface',
    desc: 'Responsive, accessible, light/dark-themed web experience running 100% locally in the browser',
  },
];

export default function ProjectInfo() {
  useEffect(() => {
    trackVisitedModule('project-info');
  }, []);

  return (
    <>
      <section className="page-hero">
        <div className="container page-hero-inner">
          <span className="eyebrow">
            <Info size={14} aria-hidden="true" />
            Academic Overview
          </span>
          <h1>Project Information</h1>
          <p>
            Documentation overview of the SteroidSafe platform: the problem it addresses, objectives,
            technical architecture, and scope limitations.
          </p>
        </div>
      </section>

      <section className="section section-surface">
        <div className="container">
          <div className="grid-2">
            <div className="card">
              <div className="card-icon danger">
                <AlertTriangle size={22} />
              </div>
              <h2>Problem Statement</h2>
              <p style={{ marginTop: 10 }}>
                Non-medical anabolic steroid misuse among college students, young adults, and
                recreational gym-goers is frequently fueled by social media ideals, peer pressure,
                and misleading online fitness advice. Many individuals encounter exaggerated claims
                before ever receiving clear, accessible education about potential cardiovascular,
                liver, hormonal, reproductive, or mental-health risks.
              </p>
            </div>

            <div className="card">
              <div className="card-icon">
                <Target size={22} />
              </div>
              <h2>Proposed Solution</h2>
              <p style={{ marginTop: 10 }}>
                SteroidSafe delivers an engaging, frontend-only digital health-awareness experience.
                Rather than presenting static walls of text, it combines an interactive body-system
                risk explorer, a 16-statement Myth vs Fact challenge, a multi-level quiz with PDF
                certificates, a weekly safe fitness planner, searchable resources, and a local
                analytics dashboard.
              </p>
            </div>
          </div>

          <div className="card" style={{ marginTop: 24 }}>
            <h2 style={{ fontSize: '1.4rem', marginBottom: 14 }}>Project Objectives</h2>
            <div className="grid-3" style={{ gap: 14 }}>
              {[
                'Increase awareness of anabolic steroid misuse among youth and fitness communities.',
                'Educate visitors clearly on potential body-system risks and individual variability.',
                'Address widespread myths, hype, and unreliable social media fitness advice.',
                'Promote sustainable safe fitness built on training, nutrition, and recovery.',
                'Encourage informed decision-making and consultation with qualified professionals.',
                'Demonstrate clean, responsive React frontend architecture without backend complexity.',
              ].map((obj) => (
                <div key={obj} style={{ display: 'flex', gap: 10, alignItems: 'flex-start' }}>
                  <CheckCircle2
                    size={18}
                    style={{ color: 'var(--color-emerald)', flexShrink: 0, marginTop: 3 }}
                  />
                  <span style={{ fontSize: '0.92rem', color: 'var(--text-secondary)' }}>{obj}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section section-alt">
        <div className="container">
          <div className="section-header">
            <span className="eyebrow">
              <Code2 size={14} />
              Engineering Stack
            </span>
            <h2>Technology Stack</h2>
            <p>Each library plays a focused role in keeping the application lightweight and maintainable.</p>
          </div>

          <div className="grid-4">
            {TECH_STACK.map((tech) => (
              <div key={tech.name} className="card">
                <Cpu size={19} style={{ color: 'var(--color-emerald)', marginBottom: 10 }} />
                <h3 style={{ fontSize: '1.05rem', marginBottom: 8 }}>{tech.name}</h3>
                <p style={{ fontSize: '0.88rem' }}>{tech.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-surface">
        <div className="container">
          <div className="section-header">
            <span className="eyebrow">
              <Layers size={14} />
              Frontend Design
            </span>
            <h2>System Architecture</h2>
            <p>A layered, backend-free architecture running entirely inside the user&rsquo;s browser.</p>
          </div>

          <div className="arch-flow">
            {ARCHITECTURE_LAYERS.map((layer, index) => (
              <div key={layer.title} style={{ width: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 10 }}>
                <div className="arch-node">
                  <strong>{layer.title}</strong>
                  <span>{layer.desc}</span>
                </div>
                {index < ARCHITECTURE_LAYERS.length - 1 && (
                  <ArrowDown size={22} className="arch-arrow" aria-hidden="true" />
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-alt">
        <div className="container">
          <div className="section-header">
            <span className="eyebrow">
              <ShieldCheck size={14} />
              Transparency
            </span>
            <h2>Project Scope &amp; Limitations</h2>
          </div>

          <div className="grid-3">
            {[
              {
                icon: Database,
                title: 'Frontend-Only & Browser-Local',
                desc: 'No backend server or centralized database is used. Quiz history, fitness plans, feedback demo entries, and theme settings persist in LocalStorage. Official Google Forms on /participate are embedded externally when configured.',
              },
              {
                icon: ShieldCheck,
                title: 'No Authentication or Tracking',
                desc: 'Visitors do not register accounts, share personal records, or transmit any data to external organizations.',
              },
              {
                icon: AlertTriangle,
                title: 'Educational Only — Not Medical Advice',
                desc: 'SteroidSafe does not diagnose conditions, recommend treatments, or connect to official government or hospital systems.',
              },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.title} className="card">
                  <div className="card-icon info">
                    <Icon size={21} />
                  </div>
                  <h3 style={{ fontSize: '1.08rem', marginBottom: 8 }}>{item.title}</h3>
                  <p style={{ fontSize: '0.9rem' }}>{item.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
