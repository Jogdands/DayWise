import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { AlertTriangle, CalendarDays, CheckCircle2, Clock, Hourglass, ListTodo } from 'lucide-react';
import api, { errorText } from '../services/api';
import StatCard from '../components/StatCard';
import Loading from '../components/Loading';
import Recommendation from '../components/Recommendation';

export default function Dashboard() {
  const [tasks, setTasks] = useState(null);
  const [view, setView] = useState('Incomplete');
  const [error, setError] = useState('');
  const [version, setVersion] = useState(0); // refreshes the recommendation
  const load = () => api.get('/tasks').then((r) => setTasks(r.data.data)).catch((e) => setError(errorText(e)));
  useEffect(() => { load(); }, []);

  if (error) return <p className="error">{error}</p>;
  if (!tasks) return <Loading />;

  const today = new Date().toLocaleDateString('en-CA'); // YYYY-MM-DD in local time
  const day = (t) => t.dueDate.slice(0, 10);
  const open = tasks.filter((t) => t.status !== 'completed');
  const views = {
    'Incomplete': [Hourglass, open],
    'Overdue': [AlertTriangle, open.filter((t) => day(t) < today)],
    'Due today': [CalendarDays, open.filter((t) => day(t) === today)],
    'In progress': [Clock, open.filter((t) => t.status === 'in-progress')],
    'Completed': [CheckCircle2, tasks.filter((t) => t.status === 'completed')],
    'All tasks': [ListTodo, tasks],
  };
  const items = views[view][1];
  const percent = tasks.length ? Math.round(((tasks.length - open.length) / tasks.length) * 100) : 0;

  const complete = async (id) => {
    try {
      await api.patch(`/tasks/${id}/status`, { status: 'completed' });
      await load();
      setVersion((v) => v + 1);
    } catch (e) { setError(errorText(e)); }
  };

  return (
    <>
      <h1>Dashboard</h1>
      <p><progress value={percent} max="100" /> {percent}% of all tasks completed</p>
      <Recommendation key={version} />
      <div className="stats">
        {Object.entries(views).map(([label, [icon, list]]) => (
          <StatCard key={label} icon={icon} label={label} value={list.length} active={view === label} onClick={() => setView(label)} />
        ))}
      </div>
      <section className="card">
        <h2>{view} ({items.length})</h2>
        {!items.length && <p>No tasks here. <Link to="/tasks">Go to Tasks</Link></p>}
        {items.map((t) => (
          <p className="row" key={t._id}>
            <span>{t.title} <small className={`tag ${t.status !== 'completed' && day(t) < today ? 'late' : ''}`}>
              {t.status === 'completed' ? 'completed' : day(t) < today ? 'overdue' : t.status}
            </small></span>
            <span><small>due {day(t)}</small>
              {t.status !== 'completed' && <button className="secondary" onClick={() => complete(t._id)}>Mark completed</button>}
            </span>
          </p>
        ))}
      </section>
    </>
  );
}
