import { AnimatePresence, motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, CheckCircle2, XCircle } from 'lucide-react';
import Button from './Button';
import ProgressBar from './ProgressBar';

const LETTERS = ['A', 'B', 'C', 'D'];

export default function QuizQuestion({
  question,
  index,
  total,
  selectedOption,
  onSelectOption,
  onPrev,
  onNext,
  isFirst,
  isLast,
  level,
}) {
  const isAnswered = selectedOption !== undefined;
  const isCorrect = isAnswered && selectedOption === question.correctIndex;
  const progress = ((index + (isAnswered ? 1 : 0)) / total) * 100;

  return (
    <motion.div
      key={question.id}
      className="mf-card"
      initial={{ opacity: 0, x: 12 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.22 }}
    >
      <div className="mf-meta-row">
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          <span className="badge badge-mint">{level}</span>
          <span className="badge badge-info">{question.category}</span>
        </div>
        <span style={{ fontSize: '0.88rem', fontWeight: 600, color: 'var(--text-muted)' }}>
          Question {index + 1} of {total}
        </span>
      </div>

      <ProgressBar value={progress} label="Quiz progress" />

      <h3 style={{ marginTop: 24, fontSize: '1.3rem', lineHeight: 1.4 }}>
        {question.question}
      </h3>

      <div className="quiz-options-list">
        {question.options.map((opt, optIdx) => {
          const classes = ['quiz-option'];
          if (isAnswered) {
            if (optIdx === question.correctIndex) classes.push('correct');
            else if (optIdx === selectedOption) classes.push('incorrect');
          }
          return (
            <button
              key={optIdx}
              type="button"
              className={classes.join(' ')}
              onClick={() => onSelectOption(optIdx)}
              disabled={isAnswered}
            >
              <span className="quiz-option-letter">{LETTERS[optIdx]}</span>
              <span style={{ flex: 1, color: 'var(--text-primary)' }}>{opt}</span>
              {isAnswered && optIdx === question.correctIndex && (
                <CheckCircle2 size={19} style={{ color: 'var(--color-success)', flexShrink: 0 }} />
              )}
              {isAnswered && optIdx === selectedOption && optIdx !== question.correctIndex && (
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
            transition={{ duration: 0.2 }}
          >
            <div className="feedback-box-title">
              {isCorrect ? <CheckCircle2 size={18} /> : <XCircle size={18} />}
              {isCorrect ? 'Correct Answer!' : `Incorrect — Correct answer is ${LETTERS[question.correctIndex]}.`}
            </div>
            <p>{question.explanation}</p>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="risk-nav-footer">
        <Button variant="secondary" onClick={onPrev} disabled={isFirst}>
          <ArrowLeft size={16} />
          Previous
        </Button>
        <Button variant="primary" onClick={onNext} disabled={!isAnswered}>
          {isLast ? 'Finish & View Results' : 'Next Question'}
          <ArrowRight size={16} />
        </Button>
      </div>
    </motion.div>
  );
}
