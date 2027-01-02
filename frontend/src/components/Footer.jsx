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
              Educational web platform raising awareness about anabolic steroid misuse and promoting
              safe, sustainable fitness practices.
            </p>
            <p className="footer-motto">&ldquo;Train Smart. Stay Strong. Protect Your Health.&rdquo;</p>
          </div>

          <div>
            <h4>Modules</h4>
            <ul className="footer-links">
              <li><Link to="/">Home &amp; Awareness</Link></li>
              <li><Link to="/health-risks">Health Risks</Link></li>
              <li><Link to="/quiz">Awareness Quiz</Link></li>
              <li><Link to="/safe-fitness">Safe Fitness</Link></li>
            </ul>
          </div>

          <div>
            <h4>Accounts &amp; Forms</h4>
            <ul className="footer-links">
              <li><Link to="/register">Register</Link></li>
              <li><Link to="/login">User Login</Link></li>
              <li><Link to="/account">User Dashboard</Link></li>
              <li><Link to="/admin/login">Admin Verification</Link></li>
              <li><Link to="/participate">Google Forms Hub</Link></li>
            </ul>
          </div>

          <div>
            <h4>Educational Disclaimer</h4>
            <div className="footer-disclaimer-box">
              SteroidSafe is strictly for educational awareness and academic demonstration. It does
              not diagnose medical conditions, prescribe diets or medications, recommend steroid
              use, or replace qualified healthcare professionals.
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <span>&copy; {year} SteroidSafe • Steroid Abuse Awareness &amp; Safe Fitness Platform</span>
          <span>React + Vite + LocalStorage Demo + Google Forms</span>
        </div>
      </div>
    </footer>
  );
}
