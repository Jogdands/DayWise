# DayWise – Smart Daily Life & Productivity Manager

Plan smarter. Stay organized. Get things done.

## Problem statement

People struggle to prioritise tasks, remember deadlines and judge how much work fits in a day. DayWise puts tasks and planning in one place.

## Objectives

Organise and prioritise tasks, track deadlines, avoid overload, break down large tasks, recover missed deadlines and track productivity.

## Features

- Register, log in, log out; each user sees only their own tasks
- Add, edit, delete, complete, search, filter and sort tasks, with open tasks listed first
- Subtasks with automatic progress
- Dashboard with clickable task counts, upcoming and recent tasks, today's completion and a weekly chart
- Rule-based priority recommendation (not a trained AI model)
- Daily planner, workload warning and manual rescheduling
- Missed deadline recovery and analytics charts

## Technology

- **Frontend:** React, Vite, React Router, Axios, Recharts, Lucide React, CSS
- **Backend:** Node.js, Express, MongoDB, Mongoose, JWT, bcryptjs, express-validator
- **Testing:** node:test, Supertest, Vitest, React Testing Library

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
│   ├── tests/
│   ├── validators/
│   ├── app.js
│   └── server.js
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
    ├── screenshots/
    ├── API_Documentation.md
    ├── Code0_Activities.md
    └── Testing_Report.md
```

## Database design

MongoDB stores two collections, accessed through Mongoose.

- **User:** name, email (unique), password (hash), availableHoursPerDay, timestamps
- **Task:** userId, title, description, category, priority, importance, status, dueDate, estimatedDuration, subtasks, completedAt, timestamps. Indexed on userId and dueDate.

## API

See [API documentation](docs/API_Documentation.md).

## Setup

Requires Node.js (current LTS) and MongoDB (local or a connection string).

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

Run `npm test` in `backend` (needs local MongoDB) and in `frontend`. There are 12 backend tests and 1 frontend test. Results: [Testing report](docs/Testing_Report.md).

Vulnerable dependencies reported by `npm audit` were upgraded (Mongoose, React Router, Vitest and jsdom).

## Demo video

[Watch the DayWise demo]https://drive.google.com/file/d/1StJXsLv4wy345qM-CkCBTMAWiio4Ftp7/view?usp=sharing

## Screenshots

### Login
![Login](docs/screenshots/login.jpeg)

### Dashboard
![Dashboard](docs/screenshots/dashboard.jpeg)

### Tasks
![Tasks](docs/screenshots/tasks.jpeg)

### Daily planner
![Daily planner](docs/screenshots/daily%20planner.jpeg)

### Analytics
![Analytics](docs/screenshots/analytics.jpeg)

### Profile
![Profile](docs/screenshots/profile.jpeg)

## Known limitations

- No rate limiting, password reset or pagination
- Login token is kept in localStorage
- Category filter needs an exact match
- Recommendations use fixed rules
- The frontend test covers only the registration form
- The production build shows a warning for a JavaScript bundle larger than 500 kB
- No live demo

## Future enhancements

Reminders, recurring tasks, pagination and deployment.

## AI-assisted development

Claude generated the initial code, tests, documentation and later interface updates. I set up and ran the project, tested it, and upgraded vulnerable dependencies with Claude's guidance.

I used Code0 for three activities:

1. Reviewing the authentication implementation.
2. Moving the task card into a reusable `TaskCard` component.
3. Adding a backend test for the overdue tasks API.

Details: [Code0 activities](docs/Code0_Activities.md)
