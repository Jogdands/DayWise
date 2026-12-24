export default function TaskCard({ task, onComplete, onEdit, onDelete }) {
  return (
    <article className={`card ${task.priority}`} key={task._id}>
      <h2>{task.title}</h2>
      <p>{task.description}</p>
      <p><small>{task.category}, {task.priority} priority, {task.status}, due {task.dueDate.slice(0, 10)}, {task.estimatedDuration} h</small></p>
      <progress value={task.progress} max="100" /> {task.progress}%
      {task.subtasks.length > 0 && <small> ({task.subtasks.filter((s) => s.completed).length} of {task.subtasks.length} subtasks done)</small>}
      <div>
        {task.status !== 'completed' && <button onClick={onComplete}>Mark completed</button>}
        <button className="secondary" onClick={onEdit}>Edit</button>
        <button className="secondary" onClick={onDelete}>Delete</button>
      </div>
    </article>
  );
}
