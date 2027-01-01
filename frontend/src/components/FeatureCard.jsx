import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

export default function FeatureCard({ icon: Icon, iconTone = '', title, description, to, actionLabel = 'Explore' }) {
  return (
    <div className="card card-hover feature-card">
      {Icon && (
        <div className={`card-icon ${iconTone}`}>
          <Icon size={23} aria-hidden="true" />
        </div>
      )}
      <h3>{title}</h3>
      <p>{description}</p>
      {to && (
        <Link to={to} className="card-link">
          {actionLabel}
          <ArrowRight size={16} aria-hidden="true" />
        </Link>
      )}
    </div>
  );
}
