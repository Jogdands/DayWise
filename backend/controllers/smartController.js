const Task = require('../models/Task');
const User = require('../models/User');
const s = require('../services/priorityService');

// The browser sends its local date, so "today" matches the user's time zone
const dateOf = (req) => /^\d{4}-\d{2}-\d{2}$/.test(req.query.date) ? req.query.date : s.day(new Date());
const mine = (req) => Task.find({ userId: req.userId });
const ok = (res, data) => res.json({ success: true, data });

exports.priority = async (req, res) => ok(res, s.rank(await mine(req), dateOf(req)).slice(0, 3));
exports.workload = async (req, res) => {
  const user = await User.findById(req.userId);
  ok(res, s.workload(await mine(req), dateOf(req), user.availableHoursPerDay));
};
exports.overdue = async (req, res) => {
  const today = dateOf(req);
  const late = (await mine(req)).filter((t) => t.status !== 'completed' && s.day(t.dueDate) < today);
  ok(res, late.map((task) => ({
    task,
    daysOverdue: s.daysBetween(s.day(task.dueDate), today),
    suggestion: task.estimatedDuration > 3 ? 'Split into subtasks and choose a new date.' : 'Set aside time and choose a new date.',
  })));
};
exports.analytics = async (req, res) => {
  const tasks = await mine(req);
  const offset = Number(req.query.tz) || 0; // minutes, from getTimezoneOffset()
  const localDay = (d) => s.day(d.getTime() - offset * 60000);
  const weekly = [...Array(7)].map((_, i) => {
    const date = s.day(Date.parse(dateOf(req)) - (6 - i) * 86400000);
    return { date: date.slice(5), completed: tasks.filter((t) => t.completedAt && localDay(t.completedAt) === date).length };
  });
  const completed = tasks.filter((t) => t.status === 'completed').length;
  const counts = {};
  tasks.forEach((t) => { counts[t.category] = (counts[t.category] || 0) + 1; });
  ok(res, {
    weekly,
    status: [{ name: 'Completed', count: completed }, { name: 'Not completed', count: tasks.length - completed }],
    categories: Object.entries(counts).map(([name, count]) => ({ name, count })),
    productivity: tasks.length ? Math.round((completed / tasks.length) * 100) : 0,
  });
};
