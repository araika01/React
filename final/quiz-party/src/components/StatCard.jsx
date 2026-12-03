export default function StatCard({
  icon,
  label,
  value,
  description,
}) {
  return (
    <article className="stat-card">
      <div className="stat-icon">
        {icon}
      </div>

      <span className="stat-label">
        {label}
      </span>

      <strong className="stat-value">
        {value}
      </strong>

      {description && (
        <small className="stat-description">
          {description}
        </small>
      )}
    </article>
  );
}