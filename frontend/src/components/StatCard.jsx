export default function StatCard({ label, value, sub, icon: Icon }) {
  return (
    <div className="stat-card">
      <div className="stat-card-top">
        <span className="stat-label">{label}</span>
        {Icon && (
          <span className="stat-icon">
            <Icon size={18} aria-hidden="true" />
          </span>
        )}
      </div>
      <div className="stat-value">{value}</div>
      {sub && <span className="stat-sub">{sub}</span>}
    </div>
  );
}
