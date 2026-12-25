export default function StatCard({ icon: Icon, label, value, active, onClick }) {
  return (
    <button type="button" className={`card stat${active ? ' active' : ''}`} aria-pressed={active} onClick={onClick}>
      <Icon size={20} aria-hidden="true" />
      <b>{value}</b>
      {label}
    </button>
  );
}
