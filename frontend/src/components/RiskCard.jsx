import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import IconRenderer from './IconRenderer';

export default function RiskCard({ risk }) {
  const iconTone = risk.badgeType === 'danger' ? 'danger' : risk.badgeType === 'info' ? 'info' : 'warning';
  return (
    <div className="card card-hover feature-card">
      <div className={`card-icon ${iconTone}`}>
        <IconRenderer name={risk.icon} size={22} />
      </div>
      <span className={`badge badge-${risk.badgeType}`} style={{ alignSelf: 'flex-start', marginBottom: 10 }}>
        {risk.severity}
      </span>
      <h3>{risk.label}</h3>
      <p>{risk.summary}</p>
      <Link to={`/health-risks?category=${risk.id}`} className="card-link">
        Explore system
        <ArrowRight size={16} aria-hidden="true" />
      </Link>
    </div>
  );
}
