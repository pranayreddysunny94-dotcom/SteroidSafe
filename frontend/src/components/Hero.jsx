import { motion } from 'framer-motion';
import { ArrowRight, BookOpenCheck, ShieldCheck, Sparkles } from 'lucide-react';
import Button from './Button';

export default function Hero() {
  return (
    <section className="hero">
      <div className="container hero-grid">
        <motion.div
          className="hero-content"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="eyebrow">
            <ShieldCheck size={14} aria-hidden="true" />
            Health Awareness &amp; Safe Fitness
          </span>
          <h1>
            Build Strength. <span>Protect Your Health.</span>
          </h1>
          <p className="hero-desc">
            Understand the risks of steroid misuse, challenge fitness misconceptions and discover
            healthier ways to achieve your fitness goals.
          </p>

          <div className="hero-actions">
            <Button to="/health-risks" variant="primary" size="lg">
              Explore Health Risks
              <ArrowRight size={18} aria-hidden="true" />
            </Button>
            <Button to="/quiz" variant="secondary" size="lg">
              Test Your Knowledge
            </Button>
          </div>

          <div className="hero-meta">
            <div className="hero-meta-item">
              <BookOpenCheck size={18} aria-hidden="true" />
              Evidence-Informed Education
            </div>
            <div className="hero-meta-item">
              <Sparkles size={18} aria-hidden="true" />
              100% Interactive &amp; Local
            </div>
          </div>
        </motion.div>

        <motion.div
          className="hero-visual"
          initial={{ opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="hero-image-frame">
            <img
              src="/images/hero-fitness.jpg"
              alt="Young adult athlete preparing safely for a workout in a sunlit modern fitness studio"
            />
          </div>
          <div className="hero-float-card">
            <div className="hero-float-icon">
              <ShieldCheck size={20} aria-hidden="true" />
            </div>
            <div>
              <strong>Train Smart. Stay Strong.</strong>
              <span>Educational awareness for students, athletes &amp; gym-goers</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
