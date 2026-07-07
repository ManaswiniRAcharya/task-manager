export default function StatsCards({ tasks }) {
  const total = tasks.length;
  const completed = tasks.filter((t) => t.status === "Completed").length;
  const pending = tasks.filter((t) => t.status === "Pending").length;

  const stats = [
    { label: "Total Tasks", value: total, color: "primary" },
    { label: "Completed", value: completed, color: "success" },
    { label: "Pending", value: pending, color: "warning" },
  ];

  return (
    <div className="row mb-4">
      {stats.map((s) => (
        <div className="col-md-4 mb-2" key={s.label}>
          <div className={`card border-${s.color} shadow-sm`}>
            <div className="card-body text-center">
              <h6 className="text-muted">{s.label}</h6>
              <h3 className={`text-${s.color}`}>{s.value}</h3>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}