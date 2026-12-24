const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../models/User');

const publicUser = (u) => ({ id: u._id, name: u.name, email: u.email, availableHoursPerDay: u.availableHoursPerDay });
const sendAuth = (res, status, user) => {
  const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: '7d' });
  res.status(status).json({ success: true, data: { token, user: publicUser(user) } });
};
const sendUser = (res, user) => user
  ? res.json({ success: true, data: publicUser(user) })
  : res.status(401).json({ success: false, message: 'Account not found' });

exports.register = async (req, res) => {
  const { name, email, password } = req.body;
  const user = await User.create({ name, email, password: await bcrypt.hash(password, 10) });
  sendAuth(res, 201, user);
};
exports.login = async (req, res) => {
  const user = await User.findOne({ email: req.body.email }).select('+password');
  if (!user || !(await bcrypt.compare(req.body.password, user.password))) {
    return res.status(401).json({ success: false, message: 'Invalid email or password' });
  }
  sendAuth(res, 200, user);
};
exports.me = async (req, res) => sendUser(res, await User.findById(req.userId));
exports.updateProfile = async (req, res) => {
  const changes = {};
  for (const key of ['name', 'availableHoursPerDay']) {
    if (req.body[key] !== undefined) changes[key] = req.body[key];
  }
  sendUser(res, await User.findByIdAndUpdate(req.userId, changes, { new: true, runValidators: true }));
};
