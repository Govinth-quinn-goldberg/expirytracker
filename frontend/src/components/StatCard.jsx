
function StatCard({ title, count, description }) {
  return (
    <div className="stat-card">
      <p>{title}</p>

      <h2>{count}</h2>

      <span>{description}</span>
    </div>
  );
}

export default StatCard;
