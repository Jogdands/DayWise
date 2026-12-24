import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api, { errorText } from '../services/api';

export default function Dashboard() {
  const [tasks, setTasks] = useState(null);
  const [error, setError] = useState('');
  useEffect(() => {
    api.get('/tasks').then((r) => setTasks(r.data.data)).catch((e) => setError(errorText(e)));
  }, []);
  if (error) return <p className="error">{error}</p>;
  if (!tasks) return <p>Loading…</p>;

  const today = new Date().toLocaleDateString('en-CA'); // YYYY-MM-DD in local time
  const day = (t) => t.dueDate.slice(0, 10);
  const open = tasks.filter((t) => t.status !== 'completed');
  const todays = tasks.filter((t) => day(t) === today);
  const done = todays.filter((t) => t.status === 'completed').length;
  const stats = {
    'Total': tasks.length,
    'Completed': tasks.length - open.length,
    'Pending': tasks.filter((t) => t.status === 'pending').length,
    'In progress': tasks.filter((t) => t.status === 'in-progress').length,
    'Overdue': open.filter((t) => day(t) < today).length,
    'Due today': todays.length,
    'Done today': todays.length ? `${Math.round((done / todays.length) * 100)}%` : '–',
  };
  const upcoming = open.filter((t) => day(t) >= today).slice(0, 5);
  const recent = [...tasks].sort((a, b) => b.createdAt.localeCompare(a.createdAt)).slice(0, 5);
  const list = (title, items) => (
    <section className="card">
      <h2>{title}</h2>
      {items.length ? items.map((t) => <p key={t._id}>{t.title} <small>due {day(t)}</small></p>) : <p>Nothing here yet.</p>}
    </section>
  );
  return (
    <>
      <h1>Dashboard</h1>
      {!tasks.length && <p><Link to="/tasks">Add your first task</Link></p>}
      <div className="stats">
        {Object.entries(stats).map(([label, value]) => <div className="card" key={label}><b>{value}</b>{label}</div>)}
      </div>
      {list('Upcoming deadlines', upcoming)}
      {list('Recent tasks', recent)}
    </>
  );
}
