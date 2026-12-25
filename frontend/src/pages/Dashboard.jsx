import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { AlertTriangle, CalendarClock, CalendarDays, CheckCircle2, Circle, Clock, History, Hourglass, ListTodo } from 'lucide-react';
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
  const todays = tasks.filter((t) => day(t) === today);
  // Order matters: polish.css colours the 2nd card green and the 5th red
  const views = {
    'Incomplete': [Hourglass, open],
    'Completed': [CheckCircle2, tasks.filter((t) => t.status === 'completed')],
    'Pending': [Circle, open.filter((t) => t.status === 'pending')],
    'In progress': [Clock, open.filter((t) => t.status === 'in-progress')],
    'Overdue': [AlertTriangle, open.filter((t) => day(t) < today)],
    'Due today': [CalendarDays, todays.filter((t) => t.status !== 'completed')],
    'Upcoming': [CalendarClock, open.filter((t) => day(t) > today)],
    'Recent': [History, [...tasks].sort((x, y) => y.createdAt.localeCompare(x.createdAt)).slice(0, 5)],
    'All tasks': [ListTodo, tasks],
  };
  const items = views[view][1];
  const done = todays.filter((t) => t.status === 'completed').length;
  const percent = todays.length ? Math.round((done / todays.length) * 100) : 0;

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
      <p>{todays.length
        ? <><progress value={percent} max="100" /> {percent}% of today’s tasks completed</>
        : 'No tasks due today.'}</p>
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
