import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, CheckCircle2, HelpCircle, XCircle } from 'lucide-react';
import Button from './Button';
import ProgressBar from './ProgressBar';

export default function MythFactCard({
  item,
  index,
  total,
  correctCount,
  selectedAnswer,
  onSelect,
  onNext,
}) {
  const isAnswered = selectedAnswer !== null;
  const isCorrect = isAnswered && selectedAnswer === item.answer;
  const progress = ((index + (isAnswered ? 1 : 0)) / total) * 100;

  return (
    <motion.div
      key={item.id}
      className="mf-card"
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.24 }}
    >
      <div className="mf-meta-row">
        <span className="badge badge-mint">{item.category}</span>
        <span style={{ fontSize: '0.88rem', fontWeight: 600, color: 'var(--text-muted)' }}>
          Statement {index + 1} of {total} &bull; Score: {correctCount}
        </span>
      </div>

      <ProgressBar value={progress} label="Myth vs Fact progress" />

      <div className="mf-statement">&ldquo;{item.statement}&rdquo;</div>

      <div className="mf-choice-grid">
        {['Myth', 'Fact'].map((choice) => {
          const classes = ['mf-choice-btn'];
          if (isAnswered) {
            if (choice === item.answer) classes.push('correct');
            else if (choice === selectedAnswer && choice !== item.answer) classes.push('incorrect');
          }
          return (
            <button
              key={choice}
              type="button"
              className={classes.join(' ')}
              onClick={() => onSelect(choice)}
              disabled={isAnswered}
            >
              {isAnswered && choice === item.answer ? (
                <CheckCircle2 size={24} />
              ) : isAnswered && choice === selectedAnswer ? (
                <XCircle size={24} />
              ) : (
                <HelpCircle size={24} style={{ color: 'var(--color-emerald)' }} />
              )}
              <span>{choice}</span>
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
              {isCorrect ? 'Correct!' : 'Not quite.'} This statement is a {item.answer}.
            </div>
            <p>{item.explanation}</p>
          </motion.div>
        )}
      </AnimatePresence>

      {isAnswered && (
        <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: 22 }}>
          <Button variant="primary" onClick={onNext}>
            {index + 1 === total ? 'View Final Result' : 'Next Statement'}
            <ArrowRight size={17} />
          </Button>
        </div>
      )}
    </motion.div>
  );
}
