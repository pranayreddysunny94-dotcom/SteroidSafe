import { Link } from 'react-router-dom';
import { ArrowLeft, Info, Mail } from 'lucide-react';
import Button from '../components/Button';
import BrandLogo from '../components/BrandLogo';

export default function ForgotPassword() {
  return (
    <section className="auth-page">
      <div className="container auth-container">
        <div className="card auth-card">
          <div className="auth-card-head">
            <Link to="/" aria-label="SteroidSafe Home" style={{ display: 'inline-flex', marginBottom: 14 }}>
              <BrandLogo />
            </Link>
            <span className="badge badge-info" style={{ marginBottom: 12 }}>
              <Mail size={12} aria-hidden="true" />
              Local Demo Notice
            </span>
            <h1>Forgot Password</h1>
            <p>Password recovery requires a backend mail service.</p>
          </div>

          <div className="disclaimer-banner mint" style={{ marginBottom: 22 }}>
            <Info size={18} aria-hidden="true" />
            <p>
              SteroidSafe is a frontend-only application with no backend server, so no reset emails
              are sent. To test again, register a new demo account with a different email or clear
              this browser&rsquo;s site storage.
            </p>
          </div>

          <Button to="/login" variant="primary" size="lg" style={{ width: '100%' }}>
            <ArrowLeft size={16} />
            Back to Login
          </Button>
        </div>
      </div>
    </section>
  );
}
