const { test } = require('node:test');
const assert = require('node:assert');
const { scoreTask, workload } = require('../services/priorityService');

const make = (title, importance, hours, dueDate = '2026-12-24') =>
  ({ title, importance, status: 'pending', estimatedDuration: hours, dueDate });

test('scores an important task due today as high', () => {
  assert.equal(scoreTask(make('a', 'high', 1), '2026-12-24').suggestedPriority, 'high');
});
test('marks an old task as overdue', () => {
  assert.match(scoreTask(make('a', 'low', 1, '2026-12-22'), '2026-12-24').explanation, /overdue by 2/);
});
test('warns about overload and suggests the lowest ranked task', () => {
  const result = workload([make('keep', 'high', 5), make('move', 'low', 4)], '2026-12-24', 6);
  assert.equal(result.planned, 9);
  assert.equal(result.overloaded, true);
  assert.deepEqual(result.suggestions, ['move']);
});
