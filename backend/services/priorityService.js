// Rule-based scoring (not a trained AI model). Dates are YYYY-MM-DD strings.
const day = (d) => new Date(d).toISOString().slice(0, 10);
const daysBetween = (from, to) => Math.round((new Date(to) - new Date(from)) / 86400000);

function scoreTask(task, today) {
  const left = daysBetween(today, day(task.dueDate));
  let score = { high: 30, medium: 15, low: 5 }[task.importance];
  const reasons = [`${task.importance} importance`];
  if (left < 0) { score += 50; reasons.push(`overdue by ${-left} day(s)`); }
  else {
    score += left === 0 ? 40 : left <= 2 ? 30 : left <= 7 ? 15 : 0;
    reasons.push(left === 0 ? 'due today' : `due in ${left} day(s)`);
  }
  if (task.status === 'in-progress') { score += 10; reasons.push('already started'); }
  if (task.estimatedDuration >= 4 && left <= 7) { score += 5; reasons.push('long task, start early'); }
  const suggestedPriority = score >= 60 ? 'high' : score >= 35 ? 'medium' : 'low';
  return { score, suggestedPriority, explanation: `Ranked by: ${reasons.join(', ')}.` };
}

const rank = (tasks, today) => tasks.filter((t) => t.status !== 'completed')
  .map((task) => ({ task, ...scoreTask(task, today) })).sort((a, b) => b.score - a.score);

// Hours still to do, reduced by finished subtasks
const hoursLeft = (t) => t.estimatedDuration * (1 - (t.progress || 0) / 100);

function workload(tasks, date, available) {
  const open = rank(tasks.filter((t) => day(t.dueDate) === date), date);
  const planned = open.reduce((sum, r) => sum + hoursLeft(r.task), 0);
  let excess = planned - available;
  const suggestions = [];
  for (const { task } of [...open].reverse()) { // lowest score moves first
    if (excess <= 0) break;
    suggestions.push(task.title);
    excess -= hoursLeft(task);
  }
  return { planned: Math.round(planned * 100) / 100, available, overloaded: planned > available, suggestions };
}

module.exports = { day, daysBetween, scoreTask, rank, workload };
