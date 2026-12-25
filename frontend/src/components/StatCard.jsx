export default function StatCard({ icon: Icon, label, value }) {
  return (
    <div className="card stat">
      <Icon size={20} aria-hidden="true" />
      <b>{value}</b>
      {label}
    </div>
  );
}
