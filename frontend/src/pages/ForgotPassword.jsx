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
            <Link to="/" aria-label="SteroidSafe Home" style={{ display: 'inline-flex', marginBottom: 18 }}>
              <BrandLogo />
            </Link>
            <span className="badge badge-info" style={{ marginBottom: 12 }}>
              <Mail size={12} aria-hidden="true" />
              Password Recovery
            </span>
            <h1>Forgot Password</h1>
            <p>Self-service password resets require verified email delivery.</p>
          </div>

          <div className="disclaimer-banner mint" style={{ marginBottom: 22 }}>
            <Info size={18} aria-hidden="true" />
            <p>
              No password-reset email service (SMTP) is configured in this local full-stack setup.
              For security, accounts are protected with BCrypt hashing on the server and cannot be
              reset from the browser without a verified token. Contact your system administrator if
              you need assistance with a test account.
            </p>
          </div>

          <Button to="/login" variant="primary" size="lg" style={{ width: '100%' }}>
            <ArrowLeft size={16} aria-hidden="true" />
            Back to Login
          </Button>
        </div>
      </div>
    </section>
  );
}
