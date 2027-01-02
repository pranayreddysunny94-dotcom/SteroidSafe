import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { toast } from 'react-toastify';
import {
  ArrowRight,
  CheckCircle2,
  ClipboardCheck,
  History,
  Info,
  RotateCcw,
  Trash2,
  XCircle,
} from 'lucide-react';
import { QUIZ_QUESTIONS } from '../data/quizQuestions';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { STORAGE_KEYS, trackVisitedModule } from '../utils/storage';
import { formatShortDate, getPerformanceTier } from '../utils/quizUtils';
import Button from '../components/Button';
import ProgressBar from '../components/ProgressBar';

const LETTERS = ['A', 'B', 'C', 'D'];

export default function Quiz() {
  const [history, setHistory] = useLocalStorage(STORAGE_KEYS.QUIZ_HISTORY, []);
  const questions = useMemo(() => QUIZ_QUESTIONS.slice(0, 10), []);

  const [stage, setStage] = useState('intro'); // intro | active | results
  const [currentIdx, setCurrentIdx] = useState(0);
  const [selectedMap, setSelectedMap] = useState({});
  const [finalResult, setFinalResult] = useState(null);

  useEffect(() => {
    trackVisitedModule('quiz');
  }, []);

  const startQuiz = () => {
    setSelectedMap({});
    setCurrentIdx(0);
    setFinalResult(null);
    setStage('active');
  };

  const activeQuestion = questions[currentIdx];
  const selectedIndex = activeQuestion ? selectedMap[activeQuestion.id] : undefined;
  const isAnswered = selectedIndex !== undefined;
  const isCorrect = isAnswered && selectedIndex === activeQuestion.correctIndex;
  const answeredCount = Object.keys(selectedMap).length;

  const handleSelectOption = (optionIndex) => {
    if (!activeQuestion || isAnswered) return;
    setSelectedMap((prev) => ({ ...prev, [activeQuestion.id]: optionIndex }));
  };

  const handleNextOrFinish = () => {
    if (currentIdx + 1 < questions.length) {
      setCurrentIdx((p) => p + 1);
      return;
    }

    const total = questions.length;
    const correct = questions.filter((q) => selectedMap[q.id] === q.correctIndex).length;
    const percentage = Math.round((correct / total) * 100);
    const tier = getPerformanceTier(percentage);

    const record = {
      id: `quiz-${Date.now()}`,
      correctAnswers: correct,
      totalQuestions: total,
      scorePercentage: percentage,
      performanceLabel: tier.label,
      completedAt: new Date().toISOString(),
    };
    setFinalResult({ ...record, message: tier.message, badge: tier.badge });
    setHistory((prev) => [record, ...(Array.isArray(prev) ? prev : [])]);
    setStage('results');
    toast.success(`Quiz complete! Score saved locally: ${percentage}%`);
  };

  const handleClearHistory = () => {
    setHistory([]);
    toast.info('Local quiz history cleared.');
  };

  const historyList = Array.isArray(history) ? history : [];

  return (
    <>
      <section className="page-hero">
        <div className="container page-hero-inner">
          <span className="eyebrow">
            <ClipboardCheck size={14} aria-hidden="true" />
            Module 3 • Interactive Quiz
          </span>
          <h1>Awareness Quiz</h1>
          <p>
            Answer 10 multiple-choice questions on anabolic steroids, health risks, myths, and safe
            fitness. Scores and attempt history are saved locally in your browser.
          </p>
        </div>
      </section>

      <section className="section section-alt">
        <div className="container">
          <div className="interactive-shell">
            {stage === 'intro' && (
              <motion.div
                className="mf-card"
                style={{ textAlign: 'center' }}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
              >
                <div className="empty-state-icon" style={{ width: 64, height: 64, marginBottom: 18 }}>
                  <ClipboardCheck size={28} aria-hidden="true" />
                </div>
                <h2>Ready for the 10-Question Challenge?</h2>
                <p style={{ marginTop: 10, maxWidth: 500, marginInline: 'auto' }}>
                  One question at a time, four options per question, immediate feedback with a short
                  explanation, and final score percentage.
                </p>
                <div style={{ marginTop: 26 }}>
                  <Button variant="primary" size="lg" onClick={startQuiz}>
                    Start Awareness Quiz
                    <ArrowRight size={18} />
                  </Button>
                </div>
              </motion.div>
            )}

            {stage === 'active' && activeQuestion && (
              <motion.div
                key={activeQuestion.id}
                className="mf-card"
                initial={{ opacity: 0, x: 12 }}
                animate={{ opacity: 1, x: 0 }}
              >
                <div className="mf-meta-row">
                  <span className="badge badge-mint">{activeQuestion.category}</span>
                  <span style={{ fontSize: '0.88rem', fontWeight: 600, color: 'var(--text-muted)' }}>
                    Question {currentIdx + 1} of {questions.length}
                  </span>
                </div>

                <ProgressBar value={(answeredCount / questions.length) * 100} label="Quiz progress" />

                <h3 style={{ marginTop: 24, fontSize: '1.28rem', lineHeight: 1.4 }}>
                  {activeQuestion.question}
                </h3>

                <div className="quiz-options-list">
                  {activeQuestion.options.map((optText, idx) => {
                    const classes = ['quiz-option'];
                    if (isAnswered) {
                      if (idx === activeQuestion.correctIndex) classes.push('correct');
                      else if (idx === selectedIndex) classes.push('incorrect');
                    }
                    return (
                      <button
                        key={idx}
                        type="button"
                        className={classes.join(' ')}
                        onClick={() => handleSelectOption(idx)}
                        disabled={isAnswered}
                      >
                        <span className="quiz-option-letter">{LETTERS[idx]}</span>
                        <span style={{ flex: 1, color: 'var(--text-primary)' }}>{optText}</span>
                        {isAnswered && idx === activeQuestion.correctIndex && (
                          <CheckCircle2 size={19} style={{ color: 'var(--color-success)', flexShrink: 0 }} />
                        )}
                        {isAnswered && idx === selectedIndex && idx !== activeQuestion.correctIndex && (
                          <XCircle size={19} style={{ color: 'var(--color-danger)', flexShrink: 0 }} />
                        )}
                      </button>
                    );
                  })}
                </div>

                <AnimatePresence>
                  {isAnswered && (
                    <motion.div
                      className={`feedback-box ${isCorrect ? 'correct' : 'incorrect'}`}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                    >
                      <div className="feedback-box-title">
                        {isCorrect ? <CheckCircle2 size={18} /> : <XCircle size={18} />}
                        {isCorrect
                          ? 'Correct!'
                          : `Incorrect — Correct option is ${LETTERS[activeQuestion.correctIndex]}.`}
                      </div>
                      <p>{activeQuestion.explanation}</p>
                    </motion.div>
                  )}
                </AnimatePresence>

                <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: 22 }}>
                  <Button variant="primary" onClick={handleNextOrFinish} disabled={!isAnswered}>
                    {currentIdx + 1 === questions.length ? 'View Final Score' : 'Next Question'}
                    <ArrowRight size={17} />
                  </Button>
                </div>
              </motion.div>
            )}

            {stage === 'results' && finalResult && (
              <motion.div
                className="mf-card"
                style={{ textAlign: 'center' }}
                initial={{ opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
              >
                <span className={`badge badge-${finalResult.badge}`} style={{ marginBottom: 14 }}>
                  {finalResult.performanceLabel}
                </span>
                <div className="score-circle">
                  <strong>{finalResult.scorePercentage}%</strong>
                  <span>
                    {finalResult.correctAnswers} / {finalResult.totalQuestions}
                  </span>
                </div>
                <h2>Quiz Complete!</h2>
                <p style={{ marginTop: 10, maxWidth: 480, marginInline: 'auto' }}>
                  {finalResult.message}
                </p>

                <div style={{ display: 'flex', justifyContent: 'center', gap: 12, marginTop: 26, flexWrap: 'wrap' }}>
                  <Button variant="primary" onClick={startQuiz}>
                    <RotateCcw size={16} />
                    Restart Quiz
                  </Button>
                  <Button to="/health-risks" variant="secondary">
                    Review Health Risks
                  </Button>
                </div>
              </motion.div>
            )}
          </div>

          <div style={{ maxWidth: 820, margin: '44px auto 0' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10, marginBottom: 14 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <History size={20} style={{ color: 'var(--color-emerald)' }} />
                <h2 style={{ fontSize: '1.38rem' }}>Previous Attempts (This Browser)</h2>
              </div>
              {historyList.length > 0 && (
                <Button variant="danger-ghost" size="sm" onClick={handleClearHistory}>
                  <Trash2 size={15} />
                  Clear History
                </Button>
              )}
            </div>

            {historyList.length === 0 ? (
              <div className="empty-state">
                <p>No quiz attempts saved in this browser yet.</p>
              </div>
            ) : (
              <div className="comparison-table-wrap">
                <table className="comparison-table">
                  <thead>
                    <tr>
                      <th>Date</th>
                      <th>Correct</th>
                      <th>Total</th>
                      <th>Score %</th>
                      <th>Performance</th>
                    </tr>
                  </thead>
                  <tbody>
                    {historyList.map((h) => (
                      <tr key={h.id}>
                        <td>{formatShortDate(h.completedAt)}</td>
                        <td>{h.correctAnswers}</td>
                        <td>{h.totalQuestions}</td>
                        <td><strong>{h.scorePercentage}%</strong></td>
                        <td>{h.performanceLabel}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            <div className="disclaimer-banner" style={{ marginTop: 16 }}>
              <Info size={18} />
              <p>Quiz attempts are stored strictly in this browser&rsquo;s LocalStorage only.</p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
