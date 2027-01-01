import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Award, RotateCcw, Scale } from 'lucide-react';
import { MYTHS_FACTS } from '../data/mythsFacts';
import MythFactCard from '../components/MythFactCard';
import Button from '../components/Button';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { STORAGE_KEYS, trackVisitedModule } from '../utils/storage';

export default function MythFact() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [correctCount, setCorrectCount] = useState(0);
  const [finished, setFinished] = useState(false);
  const [bestRecord, setBestRecord] = useLocalStorage(STORAGE_KEYS.MYTH_PROGRESS, null);

  useEffect(() => {
    trackVisitedModule('myth-fact');
  }, []);

  const total = MYTHS_FACTS.length;
  const activeItem = MYTHS_FACTS[currentIndex];

  const handleSelect = (choice) => {
    if (selectedAnswer !== null) return;
    setSelectedAnswer(choice);
    if (choice === activeItem.answer) {
      setCorrectCount((prev) => prev + 1);
    }
  };

  const handleNext = () => {
    if (currentIndex + 1 >= total) {
      const pct = Math.round((correctCount / total) * 100);
      setFinished(true);
      if (!bestRecord || pct >= bestRecord.bestPercentage) {
        setBestRecord({
          bestScore: correctCount,
          total,
          bestPercentage: pct,
          completedAt: new Date().toISOString(),
        });
      }
      return;
    }
    setCurrentIndex((prev) => prev + 1);
    setSelectedAnswer(null);
  };

  const handleRestart = () => {
    setCurrentIndex(0);
    setSelectedAnswer(null);
    setCorrectCount(0);
    setFinished(false);
  };

  const finalPercentage = Math.round((correctCount / total) * 100);

  return (
    <>
      <section className="page-hero">
        <div className="container page-hero-inner">
          <span className="eyebrow">
            <Scale size={14} aria-hidden="true" />
            Interactive Fact-Check
          </span>
          <h1>Myth vs Fact Challenge</h1>
          <p>
            Work through {total} researched statements covering steroid safety, medical use,
            adolescent health, supplements, and social media fitness advice.
          </p>
        </div>
      </section>

      <section className="section section-alt">
        <div className="container">
          <div className="interactive-shell">
            {bestRecord && !finished && (
              <div
                className="disclaimer-banner mint"
                style={{ marginBottom: 20, justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap' }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  <Award size={19} />
                  <span>
                    <strong>Your best local score:</strong> {bestRecord.bestScore}/{bestRecord.total}{' '}
                    ({bestRecord.bestPercentage}%)
                  </span>
                </div>
                <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                  Saved in this browser
                </span>
              </div>
            )}

            {!finished ? (
              <MythFactCard
                item={activeItem}
                index={currentIndex}
                total={total}
                correctCount={correctCount}
                selectedAnswer={selectedAnswer}
                onSelect={handleSelect}
                onNext={handleNext}
              />
            ) : (
              <motion.div
                className="mf-card"
                style={{ textAlign: 'center' }}
                initial={{ opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
              >
                <div className="score-circle">
                  <strong>{finalPercentage}%</strong>
                  <span>
                    {correctCount} / {total} correct
                  </span>
                </div>
                <h2>Challenge Complete!</h2>
                <p style={{ marginTop: 10, maxWidth: 520, marginInline: 'auto' }}>
                  {finalPercentage >= 80
                    ? 'Impressive accuracy! You have a strong eye for spotting fitness myths and evidence-based safety principles.'
                    : finalPercentage >= 55
                    ? 'Good work! Revisiting a few explanations in the Health Risk Explorer will reinforce the trickier points.'
                    : 'Thanks for learning! Many myths circulate widely online—exploring the About and Resources pages will help clarify them.'}
                </p>

                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'center',
                    gap: 12,
                    marginTop: 28,
                    flexWrap: 'wrap',
                  }}
                >
                  <Button variant="primary" onClick={handleRestart}>
                    <RotateCcw size={17} />
                    Restart Challenge
                  </Button>
                  <Button to="/quiz" variant="emerald">
                    Take the Awareness Quiz
                    <ArrowRight size={17} />
                  </Button>
                </div>
              </motion.div>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
