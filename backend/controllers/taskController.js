const Task = require('../models/Task');

// userId is deliberately not in this list, so a client cannot set it
const FIELDS = ['title', 'description', 'category', 'priority', 'importance', 'status', 'dueDate', 'estimatedDuration', 'subtasks'];
const pick = (body = {}) => Object.fromEntries(FIELDS.filter((f) => body[f] !== undefined).map((f) => [f, body[f]]));
const RANK = { high: 3, medium: 2, low: 1 };
// Every query includes userId so users only reach their own tasks
const own = (req) => ({ _id: req.params.id, userId: req.userId });
const send = (res, task) => task
  ? res.json({ success: true, data: task })
  : res.status(404).json({ success: false, message: 'Task not found' });

exports.create = async (req, res) => {
  const task = await Task.create({ ...pick(req.body), userId: req.userId });
  res.status(201).json({ success: true, data: task });
};
exports.list = async (req, res) => {
  const { search, category, status, priority, from, to, sort } = req.query;
  const filter = { userId: req.userId };
  if (category) filter.category = String(category);
  if (status) filter.status = String(status);
  if (priority) filter.priority = String(priority);
  if (search) filter.title = { $regex: String(search).replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), $options: 'i' };
  if (from || to) filter.dueDate = { ...(from && { $gte: from }), ...(to && { $lte: to }) };
  const tasks = await Task.find(filter).sort({ dueDate: 1 });
  // Open tasks first, completed last. Ties keep the deadline order.
  const done = (t) => Number(t.status === 'completed');
  tasks.sort((a, b) => done(a) - done(b) || (sort === 'priority' ? RANK[b.priority] - RANK[a.priority] : 0));
  res.json({ success: true, data: tasks });
};
exports.getOne = async (req, res) => send(res, await Task.findOne(own(req)));
exports.update = async (req, res) => { // also used by PATCH /status
  const task = await Task.findOne(own(req));
  if (task) await task.set(pick(req.body)).save();
  send(res, task);
};
exports.remove = async (req, res) => send(res, await Task.findOneAndDelete(own(req)));
