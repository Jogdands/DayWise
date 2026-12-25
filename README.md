# DayWise – Smart Daily Life & Productivity Manager

Plan smarter. Stay organized. Get things done.

## Problem statement

People struggle to prioritise tasks, remember deadlines and judge how much work fits in a day. DayWise puts tasks and planning in one place.

## Objectives

Organise and prioritise tasks, track deadlines, avoid overload, break down large tasks, recover missed deadlines and track productivity.

## Features

- Register, log in, log out; each user sees only their own tasks
- Add, edit, delete, complete, search, filter and sort tasks
- Subtasks with automatic progress
- Dashboard with task counts, upcoming and recent tasks, weekly chart
- Rule-based priority recommendation (not a trained AI model)
- Daily planner, workload warning and manual rescheduling
- Missed deadline recovery and analytics charts

## Technology

React, Vite, React Router, Axios, Recharts, CSS; Node.js, Express, MongoDB, Mongoose, JWT, bcryptjs, express-validator; node:test, Supertest, Vitest, React Testing Library.

## Architecture

```mermaid
flowchart LR
    A[React pages] -->|Axios and JWT| B[Express routes]
    B --> C[Auth and validation] --> D[Controllers]
    D --> E[Priority service]
    D --> F[Mongoose models] --> G[(MongoDB)]
```

## Folder structure

```text
DayWise/
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── services/
│   ├── validators/
│   └── tests/
├── frontend/
│   └── src/
│       ├── components/
│       ├── context/
│       ├── layouts/
│       ├── pages/
│       ├── services/
│       ├── styles/
│       └── tests/
└── docs/
    ├── API_Documentation.md
    ├── Testing_Report.md
    ├── Code0_Activities.md
    └── screenshots/
        ├── login.jpeg
        ├── dashboard.jpeg
        ├── tasks.jpeg
        ├── daily planner.jpeg
        ├── analytics.jpeg
        └── profile.jpeg
```

## Database design

- **User:** name, email (unique), password (hash), availableHoursPerDay, timestamps
- **Task:** userId, title, description, category, priority, importance, status, dueDate, estimatedDuration, subtasks, completedAt, timestamps. Indexed on userId and dueDate.

## API

See [API documentation](docs/API_Documentation.md).

## Setup

Requires Node.js (current LTS) and MongoDB.

1. In `backend`: copy `.env.example` to `.env`, set `MONGO_URI` (for example `mongodb://127.0.0.1:27017/daywise`) and a long random `JWT_SECRET`.
2. Run `npm install`, then `npm run dev` (port 5000).
3. In a second terminal, in `frontend`: run `npm install`, then `npm run dev`.
4. Open [http://localhost:5173](http://localhost:5173).

| Variable | Meaning |
|---|---|
| PORT | Backend port |
| MONGO_URI | MongoDB connection string |
| JWT_SECRET | Signs login tokens |
| CLIENT_URL | Allowed frontend address |
| VITE_API_URL | Frontend API address (optional) |

## Testing

Upgraded React Router, Vitest and jsdom to fix `npm audit` findings. The frontend test and production build passed, with 0 vulnerabilities.



Run `npm test` in `backend` (needs local MongoDB) and in `frontend`. Results: [Testing report](docs/Testing_Report.md).

## Screenshots

### Login
![Login](docs/screenshots/login.jpeg)

### Dashboard
![Dashboard](docs/screenshots/dashboard.jpeg)

### Tasks
![Tasks](docs/screenshots/tasks.jpeg)

### Daily Planner
![Daily Planner](docs/screenshots/daily%20planner.jpeg)

### Analytics
![Analytics](docs/screenshots/analytics.jpeg)

### Profile
![Profile](docs/screenshots/profile.jpeg)

## Known limitations

- No rate limiting, password reset or pagination
- Login token is kept in localStorage
- Category filter needs an exact match
- Recommendations use fixed rules
- No live demo

- The production build shows a warning for a JavaScript bundle larger than 500 kB
## Future enhancements

Reminders, recurring tasks, pagination, deployment.

## AI-assisted development

Claude was used as an AI coding assistant during development. Three Code0 activities were completed:

1. Reviewed the authentication implementation.
2. Extracted the task card into a reusable `TaskCard` component without changing behaviour or styling.
3. Added a backend test for the overdue tasks API to verify that pending overdue tasks are returned and completed tasks are excluded.

Generated changes were reviewed and tested. Task card actions were also manually verified.

Code0 activities: [docs/Code0_Activities.md](docs/Code0_Activities.md)
