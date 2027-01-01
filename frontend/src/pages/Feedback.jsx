import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { toast } from 'react-toastify';
import { Info, MessageSquare, Send, Star } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { fetchMyFeedback, submitFeedback } from '../api/feedbackApi';
import { extractApiError } from '../api/apiClient';
import Button from '../components/Button';
import { formatShortDate } from '../utils/quizUtils';
import { trackVisitedModule } from '../utils/storage';

const FEEDBACK_CATEGORIES = [
  'Website design',
  'Educational content',
  'Quiz experience',
  'Safe fitness information',
  'Suggestions',
];

export default function Feedback() {
  const { user, isAuthenticated } = useAuth();
  const [feedbackList, setFeedbackList] = useState([]);
  const [rating, setRating] = useState(5);
  const [submitting, setSubmitting] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    defaultValues: {
      category: 'Educational content',
      message: '',
    },
  });

  useEffect(() => {
    trackVisitedModule('feedback');
  }, []);

  useEffect(() => {
    if (!isAuthenticated) {
      setFeedbackList([]);
      return;
    }
    let active = true;
    (async () => {
      try {
        const list = await fetchMyFeedback();
        if (active) setFeedbackList(list);
      } catch {
        // Ignore gracefully
      }
    })();
    return () => { active = false; };
  }, [isAuthenticated]);

  const onSubmit = async (data) => {
    setSubmitting(true);
    try {
      const saved = await submitFeedback({
        rating,
        category: data.category,
        message: data.message.trim(),
      });
      reset({ category: data.category, message: '' });
      setRating(5);
      if (isAuthenticated) {
        setFeedbackList((prev) => [saved, ...prev]);
      }
      toast.success('Feedback saved to MySQL database!');
    } catch (err) {
      toast.error(extractApiError(err, 'Failed to submit feedback.'));
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      <section className="page-hero">
        <div className="container page-hero-inner">
          <span className="eyebrow">
            <MessageSquare size={14} aria-hidden="true" />
            Database Feedback Module
          </span>
          <h1>Feedback and Suggestions</h1>
          <p>
            Submit feedback directly to the SteroidSafe Spring Boot + MySQL backend (anonymous or
            linked to your logged-in account).
          </p>
        </div>
      </section>

      <section className="section section-alt">
        <div className="container">
          <div className="disclaimer-banner mint" style={{ marginBottom: 28, justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap' }}>
            <div style={{ display: 'flex', gap: 14, alignItems: 'flex-start', maxWidth: 680 }}>
              <Info size={19} />
              <p>
                <strong>Database vs. Google Forms:</strong> Feedback below saves directly into the
                MySQL <code>feedback</code> table. For the separate Google Forms feedback survey,
                use the Participate hub.
              </p>
            </div>
            <Button to="/participate/feedback" variant="primary" size="sm">
              Open Google Feedback Form
            </Button>
          </div>

          <div className="feedback-layout">
            <form className="card" onSubmit={handleSubmit(onSubmit)} noValidate>
              <h2 style={{ fontSize: '1.35rem', marginBottom: 6 }}>Submit Feedback</h2>
              <p style={{ fontSize: '0.86rem', color: 'var(--text-muted)', marginBottom: 20 }}>
                {isAuthenticated
                  ? `Submitting as ${user?.fullName} (${user?.email})`
                  : 'Submitting anonymously (log in to view your history later).'}
              </p>

              <div className="form-group">
                <label className="form-label" htmlFor="fb-category">Feedback Category</label>
                <select
                  id="fb-category"
                  className="form-control"
                  {...register('category', { required: 'Please select a category.' })}
                >
                  {FEEDBACK_CATEGORIES.map((cat) => (
                    <option key={cat} value={cat}>{cat}</option>
                  ))}
                </select>
                {errors.category && <span className="form-error">{errors.category.message}</span>}
              </div>

              <div className="form-group">
                <span className="form-label">Rating ({rating} / 5)</span>
                <div className="rating-stars" role="radiogroup" aria-label="Rating from 1 to 5">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      type="button"
                      className={`star-btn${star <= rating ? ' active' : ''}`}
                      onClick={() => setRating(star)}
                      aria-label={`Rate ${star} out of 5`}
                      aria-checked={rating === star}
                      role="radio"
                    >
                      <Star size={28} fill={star <= rating ? 'currentColor' : 'none'} aria-hidden="true" />
                    </button>
                  ))}
                </div>
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="fb-message">Feedback Message *</label>
                <textarea
                  id="fb-message"
                  className="form-control"
                  placeholder="Write your thoughts or suggestions (at least 10 characters)..."
                  {...register('message', {
                    required: 'Please enter a feedback message.',
                    minLength: { value: 10, message: 'Please write at least 10 characters.' },
                    maxLength: { value: 1000, message: 'Maximum 1000 characters allowed.' },
                  })}
                />
                {errors.message && <span className="form-error">{errors.message.message}</span>}
              </div>

              <Button type="submit" variant="primary" size="lg" disabled={submitting} style={{ width: '100%' }}>
                <Send size={17} />
                {submitting ? 'Submitting...' : 'Submit Feedback'}
              </Button>
            </form>

            <div className="card">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 18 }}>
                <h2 style={{ fontSize: '1.35rem' }}>My Feedback History</h2>
                {isAuthenticated && <span className="badge badge-mint">{feedbackList.length} saved</span>}
              </div>

              {!isAuthenticated ? (
                <div className="empty-state" style={{ padding: '36px 18px' }}>
                  <div className="empty-state-icon"><MessageSquare size={22} /></div>
                  <h3>Sign in to view history</h3>
                  <p>Anonymous submissions are saved to MySQL. Log in to link feedback to your account and review past entries.</p>
                  <Button to="/login" variant="secondary" size="sm">Login</Button>
                </div>
              ) : feedbackList.length === 0 ? (
                <div className="empty-state" style={{ padding: '36px 18px' }}>
                  <div className="empty-state-icon"><MessageSquare size={22} /></div>
                  <h3>No feedback yet</h3>
                  <p>Entries you submit while signed in appear here directly from MySQL.</p>
                </div>
              ) : (
                feedbackList.map((entry) => (
                  <div key={entry.id} className="feedback-entry">
                    <div className="feedback-entry-top">
                      <span className="badge badge-info">{entry.category}</span>
                      <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                        {formatShortDate(entry.createdAt)}
                      </span>
                    </div>
                    <div style={{ display: 'flex', gap: 3, marginBottom: 8, color: '#f59e0b' }}>
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star key={i} size={14} fill={i < entry.rating ? 'currentColor' : 'none'} aria-hidden="true" />
                      ))}
                    </div>
                    <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>{entry.message}</p>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
