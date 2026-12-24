# API documentation
Base URL: `http://localhost:5000/api`. Protected routes need `Authorization: Bearer <token>`.
Success: `{ "success": true, "data": ... }`. Error: `{ "success": false, "message": "..." }`. Delete returns a message instead of data.

| Method and path | Auth | Input | Success |
|---|---|---|---|
| POST /auth/register | No | name, email, password (8–72) | 201 token, user |
| POST /auth/login | No | email, password | 200 token, user |
| GET /auth/me | Yes | | 200 user |
| PUT /auth/profile | Yes | name, availableHoursPerDay | 200 user |
| POST /tasks | Yes | title, dueDate, other task fields | 201 task |
| GET /tasks | Yes | query: search, category, status, priority, from, to, sort | 200 list |
| GET /tasks/:id | Yes | | 200 task |
| PUT /tasks/:id | Yes | any task fields | 200 task |
| DELETE /tasks/:id | Yes | | 200 message |
| PATCH /tasks/:id/status | Yes | status | 200 task |
| GET /smart/priority | Yes | date | 200 top three |
| GET /smart/workload | Yes | date | 200 planned, available, overloaded, suggestions |
| GET /smart/overdue | Yes | date | 200 overdue tasks |
| GET /smart/analytics | Yes | date, tz | 200 chart data |

Errors: 400 invalid input, 401 not logged in, 404 not found, 409 duplicate email, 500 server error.
