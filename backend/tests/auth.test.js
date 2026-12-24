const { test, before, after } = require('node:test');
const assert = require('node:assert');
const t = require('./setup');

before(() => t.start('auth'));
after(t.stop);

test('registers once and rejects a duplicate email', async () => {
  const res = await t.register('a@example.com');
  assert.equal(res.status, 201);
  assert.ok(res.body.data.token);
  assert.equal(res.body.data.user.password, undefined);
  assert.equal((await t.register('a@example.com')).status, 409);
});
test('logs in with the right password only', async () => {
  const login = (password) => t.api().post('/api/auth/login').send({ email: 'a@example.com', password });
  assert.equal((await login('password123')).status, 200);
  assert.equal((await login('wrong-password')).status, 401);
});
test('blocks requests without a token', async () => {
  assert.equal((await t.api().get('/api/tasks')).status, 401);
});
