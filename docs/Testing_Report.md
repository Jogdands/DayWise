# DayWise – Testing Report

**Date tested:** 24 December 2026  
**Tester:** Sarojani Jogdand

## Test Results
## Test Summary

- Backend tests: 11 passed, 0 failed.
- Frontend tests: 1 passed, 0 failed.
- Total automated tests: 12 passed, 0 failed.

## Remarks

Backend authentication, task management, MongoDB operations, priority calculation and workload calculation tests passed successfully.

Frontend registration form validation test passed successfully.

Overdue recovery, analytics and persistence after server restart require additional manual testing.


PS C:\Users\saroj\Downloads\DayWise\backend> node -v
v22.16.0
PS C:\Users\saroj\Downloads\DayWise\backend> npm install mongoose@^9.13.6

added 1 package, changed 11 packages, and audited 125 packages in 9s

39 packages are looking for funding
  run `npm fund` for details

found 0 vulnerabilities
PS C:\Users\saroj\Downloads\DayWise\backend> npm test

> daywise-backend@1.0.0 test
> node --test --test-concurrency=1 tests/auth.test.js tests/task.test.js tests/smart.test.js

✔ registers once and rejects a duplicate email (451.2064ms)
✔ logs in with the right password only (190.4047ms)
✔ blocks requests without a token (11.1415ms)
✔ scores an important task due today as high (3.334ms)
✔ marks an old task as overdue (0.4509ms)
✔ warns about overload and suggests the lowest ranked task (1.3724ms)
✔ adds a task and saves it in MongoDB (498.6679ms)
✔ rejects a task without a title (9.2739ms)
✔ gets only the owner tasks (44.418ms)
✔ updates progress from subtasks (35.7123ms)
✔ deletes a task (23.5201ms)
ℹ tests 11
ℹ suites 0
ℹ pass 11
ℹ fail 0
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
ℹ duration_ms 4882.8686
PS C:\Users\saroj\Downloads\DayWise\backend> npm audit
found 0 vulnerabilities
PS C:\Users\saroj\Downloads\DayWise\backend> 