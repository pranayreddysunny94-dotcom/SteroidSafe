import { Link } from 'react-router-dom';
import BrandLogo from './BrandLogo';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <Link to="/" aria-label="SteroidSafe Home">
              <BrandLogo light />
            </Link>
            <p className="footer-tagline">
              An interactive digital health-awareness platform promoting informed fitness decisions
              and evidence-based education about anabolic steroid misuse.
            </p>
            <p className="footer-motto">&ldquo;Train Smart. Stay Strong. Protect Your Health.&rdquo;</p>
          </div>

          <div>
            <h4>Explore</h4>
            <ul className="footer-links">
              <li><Link to="/about">About Steroid Abuse</Link></li>
              <li><Link to="/health-risks">Health Risk Explorer</Link></li>
              <li><Link to="/causes">Causes &amp; Risk Factors</Link></li>
              <li><Link to="/myth-fact">Myth vs Fact</Link></li>
              <li><Link to="/safe-fitness">Safe Fitness Planner</Link></li>
            </ul>
          </div>

          <div>
            <h4>Interactive &amp; Forms</h4>
            <ul className="footer-links">
              <li><Link to="/quiz">Awareness Quiz</Link></li>
              <li><Link to="/resources">Knowledge Centre</Link></li>
              <li><Link to="/participate">Participate (Google Forms)</Link></li>
              <li><Link to="/participate/survey">Awareness Survey</Link></li>
              <li><Link to="/participate/register">User Registration</Link></li>
              <li><Link to="/participate/feedback">Official Feedback Form</Link></li>
              <li><Link to="/dashboard">Awareness Dashboard</Link></li>
              <li><Link to="/login">Demo Login</Link></li>
              <li><Link to="/register">Demo Registration</Link></li>
              <li><Link to="/account">User Dashboard</Link></li>
              <li><Link to="/admin/login">Admin Verification (Demo)</Link></li>
              <li><Link to="/project-info">Project Information</Link></li>
            </ul>
          </div>

          <div>
            <h4>Educational Disclaimer</h4>
            <div className="footer-disclaimer-box">
              SteroidSafe is intended strictly for educational awareness. It does not diagnose
              medical conditions, prescribe treatments, recommend steroid use, or replace guidance
              from qualified healthcare professionals. All interactive data is stored locally in
              your browser only.
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <span>&copy; {year} SteroidSafe. Built for educational awareness &amp; academic demonstration.</span>
          <span>Frontend-only • Browser LocalStorage • Zero external tracking</span>
        </div>
      </div>
    </footer>
  );
}
