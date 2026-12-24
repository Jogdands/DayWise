import { useEffect, useState } from 'react';
import api, { errorText } from '../services/api';
import TaskForm from '../components/TaskForm';
import TaskCard from '../components/TaskCard';

export default function Tasks() {
  const [tasks, setTasks] = useState([]);
  const [query, setQuery] = useState({ search: '', category: '', status: '', priority: '', to: '', sort: 'deadline' });
  const [editing, setEditing] = useState(null); // null = closed, {} = new, task = edit
  const [error, setError] = useState('');

  const load = () => api.get('/tasks', { params: query })
    .then((r) => { setTasks(r.data.data); setError(''); })
    .catch((e) => setError(errorText(e)));
  useEffect(() => { load(); }, [query]);

  const run = async (request) => {
    try { await request(); setEditing(null); await load(); }
    catch (e) { setError(errorText(e)); }
  };
  const save = (form) => run(() => form._id ? api.put(`/tasks/${form._id}`, form) : api.post('/tasks', form));
  const filter = (name) => ({ value: query[name], 'aria-label': name, onChange: (e) => setQuery({ ...query, [name]: e.target.value }) });

  return (
    <>
      <h1>Tasks</h1>
      <button onClick={() => setEditing({})}>Add task</button>
      {error && <p className="error">{error}</p>}
      {editing && <TaskForm key={editing._id || 'new'} task={editing._id ? editing : null} onSave={save} onCancel={() => setEditing(null)} />}
      <div className="filters">
        <input placeholder="Search by title" {...filter('search')} />
        <input placeholder="Category (exact)" {...filter('category')} />
        <select {...filter('status')}><option value="">All statuses</option><option>pending</option><option>in-progress</option><option>completed</option></select>
        <select {...filter('priority')}><option value="">All priorities</option><option>low</option><option>medium</option><option>high</option></select>
        <label>Due by<input type="date" {...filter('to')} /></label>
        <select {...filter('sort')}><option value="deadline">Sort by deadline</option><option value="priority">Sort by priority</option></select>
      </div>
      {!tasks.length && <p>No tasks to show.</p>}
      {tasks.map((t) => (
        <TaskCard
          key={t._id}
          task={t}
          onComplete={() => run(() => api.patch(`/tasks/${t._id}/status`, { status: 'completed' }))}
          onEdit={() => { setEditing(t); window.scrollTo(0, 0); }}
          onDelete={() => window.confirm(`Delete "${t.title}"?`) && run(() => api.delete(`/tasks/${t._id}`))}
        />
      ))}
    </>
  );
}
