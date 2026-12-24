import { useState } from 'react';
import api, { errorText } from '../services/api';
import useSmart, { today } from '../components/useSmart';
import Recommendation from '../components/Recommendation';

function Reschedule({ task, onDone }) {
  const [date, setDate] = useState('');
  const [error, setError] = useState('');
  const move = async () => {
    try { await api.put(`/tasks/${task._id}`, { dueDate: date }); onDone(); }
    catch (e) { setError(errorText(e)); }
  };
  return (
    <div className="filters">
      <input type="date" aria-label="New date" min={today()} value={date} onChange={(e) => setDate(e.target.value)} />
      <button disabled={!date} onClick={move}>Move task</button>
      {error && <span className="error">{error}</span>}
    </div>
  );
}

export default function Planner() {
  const [date, setDate] = useState(today());
  const [version, setVersion] = useState(0); // bumping it reloads everything below
  return (
    <>
      <h1>Daily planner</h1>
      <label>Date<input type="date" value={date} onChange={(e) => e.target.value && setDate(e.target.value)} /></label>
      <Day key={date + version} date={date} refresh={() => setVersion(version + 1)} />
    </>
  );
}

function Day({ date, refresh }) {
  const load = useSmart('/smart/workload', date);
  const tasks = useSmart('/tasks', date);
  const late = useSmart('/smart/overdue');
  const error = load.error || tasks.error || late.error;
  if (error) return <p className="error">{error}</p>;
  if (!load.data || !tasks.data || !late.data) return <p>Loading…</p>;
  const { planned, available, overloaded, suggestions } = load.data;
  const scheduled = tasks.data.filter((t) => t.dueDate.slice(0, 10) === date);
  return (
    <>
      <p>{planned} h of work remaining, {available} h available.</p>
      {overloaded && <p className="error">You have planned {planned} hours of work but only {available} hours available. Consider moving: {suggestions.join(', ')}.</p>}
      <Recommendation date={date} />
      {['Remaining', 'Completed'].map((title) => {
        const items = scheduled.filter((t) => (t.status === 'completed') === (title === 'Completed'));
        return (
          <section key={title}>
            <h2>{title}</h2>
            {!items.length && <p>No tasks.</p>}
            {items.map((t) => (
              <div className="card" key={t._id}>{t.title} ({t.estimatedDuration} h)
                {title === 'Remaining' && <Reschedule task={t} onDone={refresh} />}
              </div>
            ))}
          </section>
        );
      })}
      <h2>Missed deadlines</h2>
      {!late.data.length && <p>Nothing is overdue.</p>}
      {late.data.map(({ task, daysOverdue, suggestion }) => (
        <div className="card" key={task._id}>
          <b>{task.title}</b>
          <p>Was due {task.dueDate.slice(0, 10)}, {daysOverdue} day(s) overdue. {suggestion}</p>
          <Reschedule task={task} onDone={refresh} />
        </div>
      ))}
    </>
  );
}
