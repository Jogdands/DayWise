const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true, maxlength: 60 },
  email: { type: String, required: true, unique: true, lowercase: true, trim: true },
  password: { type: String, required: true, select: false }, // bcrypt hash
  availableHoursPerDay: { type: Number, default: 6, min: 1, max: 24 },
}, { timestamps: true });

module.exports = mongoose.model('User', userSchema);
