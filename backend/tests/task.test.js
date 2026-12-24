const { test, before, after } = require('node:test');
const assert = require('node:assert');
const t = require('./setup');
const Task = require('../models/Task');

let owner, other, id;
const auth = (req, token = owner) => req.set('Authorization', `Bearer ${token}`);
before(async () => {
  await t.start('task');
  owner = (await t.register('owner@example.com')).body.data.token;
  other = (await t.register('other@example.com')).body.data.token;
});
after(t.stop);

test('adds a task and saves it in MongoDB', async () => {
  const res = await auth(t.api().post('/api/tasks')).send({ title: 'Study', dueDate: '2026-12-31' });
  assert.equal(res.status, 201);
  id = res.body.data._id;
  assert.equal((await Task.findById(id)).title, 'Study');
});
test('rejects a task without a title', async () => {
  assert.equal((await auth(t.api().post('/api/tasks')).send({ dueDate: '2026-12-31' })).status, 400);
});
test('gets only the owner tasks', async () => {
  assert.equal((await auth(t.api().get('/api/tasks'))).body.data.length, 1);
  assert.equal((await auth(t.api().get('/api/tasks'), other)).body.data.length, 0);
  assert.equal((await auth(t.api().get(`/api/tasks/${id}`), other)).status, 404);
});
test('updates progress from subtasks', async () => {
  const subtasks = [{ title: 'one', completed: true }, { title: 'two' }];
  const res = await auth(t.api().put(`/api/tasks/${id}`)).send({ subtasks });
  assert.equal(res.body.data.progress, 50);
});
test('gets past pending tasks but not completed ones from the overdue endpoint', async () => {
  const pending = await auth(t.api().post('/api/tasks')).send({
    title: 'Past pending', dueDate: '2026-12-20',
  });
  const completed = await auth(t.api().post('/api/tasks')).send({
    title: 'Past completed', dueDate: '2026-12-20',
  });
  await auth(t.api().patch(`/api/tasks/${completed.body.data._id}/status`)).send({ status: 'completed' });

  const res = await auth(t.api().get('/api/smart/overdue?date=2026-12-24'));
  assert.equal(res.status, 200);
  const titles = res.body.data.map((item) => item.task.title);
  assert.ok(titles.includes('Past pending'));
  assert.ok(!titles.includes('Past completed'));
});
test('deletes a task', async () => {
  assert.equal((await auth(t.api().delete(`/api/tasks/${id}`))).status, 200);
  assert.equal(await Task.findById(id), null);
});
