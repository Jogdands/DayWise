import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { AlertTriangle, CalendarDays, CheckCircle2, Circle, Clock, ListTodo, Percent } from 'lucide-react';
import api, { errorText } from '../services/api';
import StatCard from '../components/StatCard';
import Loading from '../components/Loading';

export default function Dashboard() {
  const [tasks, setTasks] = useState(null);
  const [error, setError] = useState('');
  useEffect(() => {
    api.get('/tasks').then((r) => setTasks(r.data.data)).catch((e) => setError(errorText(e)));
  }, []);
  if (error) return <p className="error">{error}</p>;
  if (!tasks) return <Loading />;

  const today = new Date().toLocaleDateString('en-CA'); // YYYY-MM-DD in local time
  const day = (t) => t.dueDate.slice(0, 10);
  const open = tasks.filter((t) => t.status !== 'completed');
  const todays = tasks.filter((t) => day(t) === today);
  const done = todays.filter((t) => t.status === 'completed').length;
  const stats = [
    [ListTodo, 'Total', tasks.length],
    [CheckCircle2, 'Completed', tasks.length - open.length],
    [Circle, 'Pending', tasks.filter((t) => t.status === 'pending').length],
    [Clock, 'In progress', tasks.filter((t) => t.status === 'in-progress').length],
    [AlertTriangle, 'Overdue', open.filter((t) => day(t) < today).length],
    [CalendarDays, 'Due today', todays.length],
    [Percent, 'Done today', todays.length ? `${Math.round((done / todays.length) * 100)}%` : '–'],
  ];
  const upcoming = open.filter((t) => day(t) >= today).slice(0, 5);
  const recent = [...tasks].sort((a, b) => b.createdAt.localeCompare(a.createdAt)).slice(0, 5);
  const list = (title, items) => (
    <section className="card">
      <h2>{title}</h2>
      {items.length ? items.map((t) => (
        <p className="row" key={t._id}><span>{t.title}</span><small>due {day(t)}</small></p>
      )) : <p>Nothing here yet.</p>}
    </section>
  );

  return (
    <>
      <h1>Dashboard</h1>
      {!tasks.length && <p><Link to="/tasks">Add your first task</Link></p>}
      <div className="stats">
        {stats.map(([icon, label, value]) => <StatCard key={label} icon={icon} label={label} value={value} />)}
      </div>
      <div className="two">
        {list('Upcoming deadlines', upcoming)}
        {list('Recent tasks', recent)}
      </div>
    </>
  );
}
