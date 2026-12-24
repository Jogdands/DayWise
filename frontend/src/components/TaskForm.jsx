import { useState } from 'react';

const blank = { title: '', description: '', category: 'General', priority: 'medium', importance: 'medium', status: 'pending', dueDate: '', estimatedDuration: 1, subtasks: [] };

export default function TaskForm({ task, onSave, onCancel }) {
  const [form, setForm] = useState(task ? { ...task, dueDate: task.dueDate.slice(0, 10) } : blank);
  const [step, setStep] = useState('');
  const set = (key, value) => setForm((f) => ({ ...f, [key]: value }));
  const input = (label, name, props) => (
    <label>{label}<input value={form[name]} onChange={(e) => set(name, e.target.value)} {...props} /></label>
  );
  const select = (label, name, options) => (
    <label>{label}<select value={form[name]} onChange={(e) => set(name, e.target.value)}>
      {options.map((o) => <option key={o}>{o}</option>)}
    </select></label>
  );
  const addStep = () => {
    if (!step.trim()) return;
    set('subtasks', [...form.subtasks, { title: step.trim(), completed: false }]);
    setStep('');
  };
  const levels = ['low', 'medium', 'high'];

  return (
    <form className="card" onSubmit={(e) => { e.preventDefault(); onSave(form); }}>
      <h2>{task ? 'Edit task' : 'New task'}</h2>
      {input('Title', 'title', { required: true, maxLength: 120 })}
      {input('Description', 'description', { maxLength: 2000 })}
      {input('Category', 'category')}
      {input('Due date', 'dueDate', { type: 'date', required: true })}
      {input('Estimated hours', 'estimatedDuration', { type: 'number', min: 0.25, max: 100, step: 0.25 })}
      {select('Priority', 'priority', levels)}
      {select('Importance', 'importance', levels)}
      {select('Status', 'status', ['pending', 'in-progress', 'completed'])}
      <label>New subtask<input value={step} onChange={(e) => setStep(e.target.value)} /></label>
      <button type="button" className="secondary" onClick={addStep}>Add subtask</button>
      {form.subtasks.map((s, i) => (
        <p key={i}>
          <label className="check"><input type="checkbox" checked={s.completed}
            onChange={() => set('subtasks', form.subtasks.map((x, j) => j === i ? { ...x, completed: !x.completed } : x))} />{s.title}</label>
          <button type="button" className="secondary" onClick={() => set('subtasks', form.subtasks.filter((_, j) => j !== i))}>Remove</button>
        </p>
      ))}
      <button>Save task</button> <button type="button" className="secondary" onClick={onCancel}>Cancel</button>
    </form>
  );
}
