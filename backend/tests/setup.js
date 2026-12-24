// Uses a separate local database so your real tasks are never touched
process.env.JWT_SECRET = 'test-secret';
const mongoose = require('mongoose');
const request = require('supertest');
const app = require('../app');
const User = require('../models/User');

exports.api = () => request(app);
exports.start = async (name) => {
  await mongoose.connect(`mongodb://127.0.0.1:27017/daywise_${name}_test`);
  await mongoose.connection.dropDatabase();
  await User.init(); // builds the unique email index
};
exports.stop = async () => {
  await mongoose.connection.dropDatabase();
  await mongoose.disconnect();
};
exports.register = (email) => request(app).post('/api/auth/register').send({ name: 'Test', email, password: 'password123' });
