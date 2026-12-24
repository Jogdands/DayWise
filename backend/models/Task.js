const mongoose = require('mongoose');
const LEVELS = ['low', 'medium', 'high'];
const STATUSES = ['pending', 'in-progress', 'completed'];
const level = { type: String, enum: LEVELS, default: 'medium' };

const taskSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  title: { type: String, required: true, trim: true, maxlength: 120 },
  description: { type: String, default: '', maxlength: 2000 },
  category: { type: String, default: 'General', trim: true },
  priority: level,
  importance: level,
  status: { type: String, enum: STATUSES, default: 'pending' },
  dueDate: { type: Date, required: true },
  estimatedDuration: { type: Number, default: 1, min: 0.25, max: 100 }, // hours
  subtasks: [{ title: { type: String, required: true }, completed: { type: Boolean, default: false } }],
  completedAt: { type: Date, default: null },
}, { timestamps: true, toJSON: { virtuals: true } });

taskSchema.index({ userId: 1, dueDate: 1 });
// Progress is calculated, not stored
taskSchema.virtual('progress').get(function () {
  if (!this.subtasks.length) return this.status === 'completed' ? 100 : 0;
  return Math.round((this.subtasks.filter((s) => s.completed).length / this.subtasks.length) * 100);
});
taskSchema.pre('save', function () {
  if (this.status !== 'completed') this.completedAt = null;
  else if (!this.completedAt) this.completedAt = new Date();
});

module.exports = mongoose.model('Task', taskSchema);
Object.assign(module.exports, { LEVELS, STATUSES });
