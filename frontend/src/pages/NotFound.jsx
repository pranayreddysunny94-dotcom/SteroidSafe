import { ArrowLeft, Compass } from 'lucide-react';
import Button from '../components/Button';

export default function NotFound() {
  return (
    <section className="notfound-wrap">
      <div className="container" style={{ maxWidth: 560 }}>
        <div className="empty-state-icon" style={{ width: 64, height: 64, marginBottom: 20 }}>
          <Compass size={30} />
        </div>
        <div className="notfound-code">404</div>
        <h1 style={{ fontSize: '1.9rem', marginTop: 10 }}>Page Not Found</h1>
        <p style={{ marginTop: 12, marginBottom: 28 }}>
          The page you are looking for does not exist or may have been moved. Use the button below
          to return safely to the SteroidSafe homepage.
        </p>
        <div style={{ display: 'flex', justifyContent: 'center', gap: 12, flexWrap: 'wrap' }}>
          <Button to="/" variant="primary" size="lg">
            <ArrowLeft size={17} />
            Back to Home
          </Button>
          <Button to="/resources" variant="secondary" size="lg">
            Browse Resources
          </Button>
        </div>
      </div>
    </section>
  );
}
