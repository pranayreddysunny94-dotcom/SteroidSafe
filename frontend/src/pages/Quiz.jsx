import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { toast } from 'react-toastify';
import {
  ArrowLeft,
  ArrowRight,
  Award,
  CheckCircle2,
  ClipboardCheck,
  Download,
  History,
  Info,
  LogIn,
  RotateCcw,
  XCircle,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { fetchQuizHistory, fetchQuizQuestions, submitQuizAnswers } from '../api/quizApi';
import { extractApiError } from '../api/apiClient';
import { QUIZ_LEVELS } from '../data/quizQuestions';
import Button from '../components/Button';
import ProgressBar from '../components/ProgressBar';
import { formatShortDate } from '../utils/quizUtils';
import { generateAwarenessCertificate } from '../utils/certificateUtils';
import { trackVisitedModule } from '../utils/storage';

const OPTION_KEYS = ['A', 'B', 'C', 'D'];

export default function Quiz() {
  const { user, isAuthenticated } = useAuth();
  const [selectedLevel, setSelectedLevel] = useState('Beginner');
  const [stage, setStage] = useState('intro'); // intro | active | results
  const [questions, setQuestions] = useState([]);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [answers, setAnswers] = useState({}); // { [questionId]: 'A' | 'B' | 'C' | 'D' }
  const [loading, setLoading] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState(null);
  const [history, setHistory] = useState([]);
  const [participantName, setParticipantName] = useState('');

  useEffect(() => {
    trackVisitedModule('quiz');
  }, []);

  useEffect(() => {
    if (user?.fullName && !participantName) {
      setParticipantName(user.fullName);
    }
  }, [user, participantName]);

  useEffect(() => {
    if (!isAuthenticated) {
      setHistory([]);
      return;
    }
    let active = true;
    (async () => {
      try {
        const data = await fetchQuizHistory();
        if (active) setHistory(data);
      } catch {
        // Ignore gracefully
      }
    })();
    return () => { active = false; };
  }, [isAuthenticated]);

  const startQuiz = async () => {
    if (!isAuthenticated) {
      toast.info('Please log in to submit and save your quiz results.');
    }
    setLoading(true);
    try {
      const qs = await fetchQuizQuestions(selectedLevel.toUpperCase());
      if (!qs || qs.length === 0) {
        toast.error('No questions available for this level.');
        return;
      }
      setQuestions(qs);
      setAnswers({});
      setCurrentIdx(0);
      setResult(null);
      setStage('active');
    } catch (err) {
      toast.error(extractApiError(err, 'Could not load quiz questions from backend.'));
    } finally {
      setLoading(false);
    }
  };

  const handleSelectOption = (optionKey) => {
    const q = questions[currentIdx];
    setAnswers((prev) => ({ ...prev, [q.id]: optionKey }));
  };

  const handleSubmitQuiz = async () => {
    if (!isAuthenticated) {
      toast.warning('Sign in to evaluate and save your quiz on the server.');
      return;
    }
    setSubmitting(true);
    try {
      const payload = {
        difficulty: selectedLevel.toUpperCase(),
        answers: questions.map((q) => ({
          questionId: q.id,
          selectedOption: answers[q.id],
        })),
      };
      const evaluated = await submitQuizAnswers(payload);
      setResult(evaluated);
      setStage('results');
      toast.success(`Quiz evaluated & saved! Score: ${evaluated.scorePercentage}%`);
      const updatedHist = await fetchQuizHistory();
      setHistory(updatedHist);
    } catch (err) {
      toast.error(extractApiError(err, 'Failed to submit quiz.'));
    } finally {
      setSubmitting(false);
    }
  };

  const handleDownloadCertificate = () => {
    if (!result) return;
    generateAwarenessCertificate({
      participantName: participantName.trim() || user?.fullName || 'Participant',
      level: result.difficulty,
      score: result.correctAnswers,
      total: result.totalQuestions,
      percentage: result.scorePercentage,
      completedAt: result.completedAt,
    });
    toast.info('PDF participation certificate generated.');
  };

  const activeQuestion = questions[currentIdx];
  const answeredCount = Object.keys(answers).length;
  const allAnswered = questions.length > 0 && answeredCount === questions.length;
  const currentSelected = activeQuestion ? answers[activeQuestion.id] : undefined;

  return (
    <>
      <section className="page-hero">
        <div className="container page-hero-inner">
          <span className="eyebrow">
            <ClipboardCheck size={14} aria-hidden="true" />
            Server-Evaluated Assessment
          </span>
          <h1>Awareness Quiz</h1>
          <p>
            Questions are served by Spring Boot without exposing correct answers beforehand.
            Submit your completed quiz to evaluate scores server-side, store results in MySQL, and
            download a PDF participation certificate.
          </p>
        </div>
      </section>

      <section className="section section-alt">
        <div className="container">
          {!isAuthenticated && (
            <div className="disclaimer-banner warning" style={{ maxWidth: 820, margin: '0 auto 24px', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap' }}>
              <div style={{ display: 'flex', gap: 12, alignItems: 'flex-start', maxWidth: 580 }}>
                <Info size={19} aria-hidden="true" />
                <p>
                  You can preview quiz questions as a guest, but <strong>logging in is required</strong> to
                  submit answers for server-side evaluation and save quiz history.
                </p>
              </div>
              <Button to="/login" variant="primary" size="sm">
                <LogIn size={15} />
                Login
              </Button>
            </div>
          )}

          <div className="interactive-shell">
            {stage === 'intro' && (
              <motion.div className="mf-card" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}>
                <h2>Select difficulty level</h2>
                <p style={{ marginTop: 8 }}>
                  Correct answers stay hidden on the server until you submit your quiz.
                </p>

                <div className="quiz-level-grid">
                  {QUIZ_LEVELS.map((lvl) => (
                    <button
                      key={lvl.id}
                      type="button"
                      className={`level-card${selectedLevel === lvl.id ? ' selected' : ''}`}
                      onClick={() => setSelectedLevel(lvl.id)}
                    >
                      <span className="badge badge-mint">{lvl.questionCount} Questions</span>
                      <h3>{lvl.title}</h3>
                      <span style={{ fontSize: '0.82rem', fontWeight: 600, color: 'var(--color-emerald)' }}>
                        {lvl.subtitle}
                      </span>
                      <p style={{ fontSize: '0.86rem' }}>{lvl.description}</p>
                    </button>
                  ))}
                </div>

                <div style={{ marginTop: 28, display: 'flex', justifyContent: 'flex-end' }}>
                  <Button variant="primary" size="lg" onClick={startQuiz} disabled={loading}>
                    {loading ? 'Loading Questions...' : `Start ${selectedLevel} Quiz`}
                  </Button>
                </div>
              </motion.div>
            )}

            {stage === 'active' && activeQuestion && (
              <motion.div key={activeQuestion.id} className="mf-card" initial={{ opacity: 0, x: 10 }} animate={{ opacity: 1, x: 0 }}>
                <div className="mf-meta-row">
                  <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                    <span className="badge badge-mint">{activeQuestion.difficulty}</span>
                    <span className="badge badge-info">{activeQuestion.category}</span>
                  </div>
                  <span style={{ fontSize: '0.88rem', fontWeight: 600, color: 'var(--text-muted)' }}>
                    Question {currentIdx + 1} of {questions.length} &bull; {answeredCount} answered
                  </span>
                </div>

                <ProgressBar value={(answeredCount / questions.length) * 100} label="Quiz progress" />

                <h3 style={{ marginTop: 24, fontSize: '1.28rem', lineHeight: 1.4 }}>
                  {activeQuestion.question}
                </h3>

                <div className="quiz-options-list">
                  {[
                    activeQuestion.optionA,
                    activeQuestion.optionB,
                    activeQuestion.optionC,
                    activeQuestion.optionD,
                  ].map((optText, idx) => {
                    const key = OPTION_KEYS[idx];
                    const isSelected = currentSelected === key;
                    return (
                      <button
                        key={key}
                        type="button"
                        className={`quiz-option${isSelected ? ' selected' : ''}`}
                        onClick={() => handleSelectOption(key)}
                      >
                        <span className="quiz-option-letter">{key}</span>
                        <span style={{ flex: 1, color: 'var(--text-primary)' }}>{optText}</span>
                      </button>
                    );
                  })}
                </div>

                <div className="risk-nav-footer">
                  <Button
                    variant="secondary"
                    onClick={() => setCurrentIdx((p) => Math.max(0, p - 1))}
                    disabled={currentIdx === 0}
                  >
                    <ArrowLeft size={16} />
                    Previous
                  </Button>

                  {currentIdx + 1 < questions.length ? (
                    <Button
                      variant="primary"
                      onClick={() => setCurrentIdx((p) => p + 1)}
                      disabled={!currentSelected}
                    >
                      Next Question
                      <ArrowRight size={16} />
                    </Button>
                  ) : (
                    <Button
                      variant="emerald"
                      onClick={handleSubmitQuiz}
                      disabled={!allAnswered || submitting || !isAuthenticated}
                    >
                      {submitting ? 'Evaluating...' : 'Submit for Evaluation'}
                    </Button>
                  )}
                </div>
              </motion.div>
            )}

            {stage === 'results' && result && (
              <motion.div className="mf-card" initial={{ opacity: 0, scale: 0.98 }} animate={{ opacity: 1, scale: 1 }}>
                <div style={{ textAlign: 'center' }}>
                  <span className="badge badge-success" style={{ marginBottom: 14 }}>
                    {result.performanceLabel}
                  </span>
                  <div className="score-circle">
                    <strong>{result.scorePercentage}%</strong>
                    <span>{result.correctAnswers} / {result.totalQuestions}</span>
                  </div>
                  <h2>{result.difficulty} Quiz Evaluated</h2>
                  <p style={{ marginTop: 6, fontSize: '0.88rem', color: 'var(--text-muted)' }}>
                    Saved in MySQL &bull; {formatShortDate(result.completedAt)}
                  </p>
                </div>

                {/* Server Breakdown */}
                <div style={{ marginTop: 26, display: 'flex', flexDirection: 'column', gap: 12 }}>
                  {result.breakdown.map((item, idx) => (
                    <div key={item.questionId} className={`feedback-box ${item.correct ? 'correct' : 'incorrect'}`} style={{ marginTop: 0 }}>
                      <div className="feedback-box-title">
                        {item.correct ? <CheckCircle2 size={17} /> : <XCircle size={17} />}
                        Q{idx + 1}: {item.question}
                      </div>
                      <p style={{ fontSize: '0.88rem' }}>
                        <strong>Your answer:</strong> {item.selectedOption} &bull;{' '}
                        <strong>Correct answer:</strong> {item.correctOption}
                      </p>
                      <p style={{ fontSize: '0.86rem', marginTop: 4 }}>{item.explanation}</p>
                    </div>
                  ))}
                </div>

                {/* Certificate */}
                <div className="cert-box">
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                    <Award size={20} style={{ color: 'var(--color-emerald)' }} />
                    <strong style={{ fontFamily: 'var(--font-heading)' }}>
                      Download Participation Certificate (PDF)
                    </strong>
                  </div>
                  <div className="cert-row">
                    <input
                      type="text"
                      className="form-control"
                      placeholder="Participant name"
                      value={participantName}
                      onChange={(e) => setParticipantName(e.target.value)}
                      maxLength={60}
                    />
                    <Button variant="primary" onClick={handleDownloadCertificate}>
                      <Download size={16} />
                      Generate Certificate
                    </Button>
                  </div>
                </div>

                <div style={{ display: 'flex', justifyContent: 'center', gap: 12, marginTop: 24, flexWrap: 'wrap' }}>
                  <Button variant="secondary" onClick={startQuiz}>
                    <RotateCcw size={16} />
                    Retake {selectedLevel}
                  </Button>
                  <Button variant="emerald" onClick={() => setStage('intro')}>
                    Choose Another Level
                  </Button>
                </div>
              </motion.div>
            )}
          </div>

          {/* Persistent MySQL Quiz History */}
          {isAuthenticated && (
            <div style={{ maxWidth: 920, margin: '48px auto 0' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 16 }}>
                <History size={20} style={{ color: 'var(--color-emerald)' }} />
                <h2 style={{ fontSize: '1.45rem' }}>Your Saved Quiz History (MySQL)</h2>
              </div>

              {history.length === 0 ? (
                <div className="empty-state">
                  <p>No quiz results saved for your account yet.</p>
                </div>
              ) : (
                <div className="comparison-table-wrap">
                  <table className="comparison-table">
                    <thead>
                      <tr>
                        <th>Date</th>
                        <th>Level</th>
                        <th>Score</th>
                        <th>Percentage</th>
                      </tr>
                    </thead>
                    <tbody>
                      {history.map((item) => (
                        <tr key={item.id}>
                          <td>{formatShortDate(item.completedAt)}</td>
                          <td><span className="badge badge-mint">{item.quizLevel}</span></td>
                          <td>{item.correctAnswers} / {item.totalQuestions}</td>
                          <td><strong>{item.scorePercentage}%</strong></td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
