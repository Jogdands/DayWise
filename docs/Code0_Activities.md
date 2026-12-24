## Activity 1: Understanding Authentication

**Development activity:** Understanding how JWT login works in DayWise.

**Actual prompt given to Code0:**

Read backend/controllers/authController.js, backend/middleware/authMiddleware.js, backend/routes/authRoutes.js and frontend/src/services/api.js. Explain how JWT authentication works in this project, with file and line references.

**How Code0 helped:**

Code0 inspected the actual project files and explained the registration, login, JWT generation, token verification, protected routes and frontend API requests.

**What I independently verified:**

- Opened authController.js and checked password hashing using bcrypt.hash().
- Verified password comparison using bcrypt.compare().
- Checked JWT creation using jwt.sign() with a seven-day expiration.
- Opened authMiddleware.js and verified jwt.verify().
- Checked protected routes in authRoutes.js.
- Verified that Axios adds the Bearer token from localStorage.

**Final outcome:**

Understood how JWT authentication works in the DayWise application, from user registration and login to token verification and protected API access. Also understood how invalid or expired tokens result in a 401 response.

# Activity 2: Refactoring a React Component

- **Development Activity:** Moving the task card from `Tasks.jsx` into a separate reusable `TaskCard.jsx` component without changing its existing behaviour or styling.

- **Actual Prompt Given to Code0:**

  Move the task card in `frontend/src/pages/Tasks.jsx` into `frontend/src/components/TaskCard.jsx` without changing behaviour or styling.

- **How Code0 Helped:**

  Code0 inspected the existing `Tasks.jsx` file and created a new `TaskCard.jsx` component inside the components folder. It moved the task card JSX into the new component and used props and callback functions to handle the Mark Completed, Edit, and Delete actions. It also updated `Tasks.jsx` to import and use the new component.

- **What I Independently Verified:**
  - Checked that `TaskCard.jsx` was created in the components folder.
  - Verified that `Tasks.jsx` imports and uses the `TaskCard` component.
  - Ran `npm run build` and confirmed that the production build completed successfully.
  - Ran `npm test` in the frontend folder and confirmed that the existing frontend test passed.
  - The frontend test result was **1 test passed, 0 failed**.
  - Started the development server using `npm run dev`. The application started successfully at `http://localhost:5173/`.
  - Browser testing of Mark Completed, Edit, and Delete actions is still pending.

- **Final Outcome:**

  Successfully refactored the task card into a separate reusable React component while preserving its existing code structure, styling, and functionality. The production build and frontend test completed successfully.

---

# Activity 3: Testing the Overdue Tasks API

- **Development Activity:** Adding a backend test for the `GET /api/smart/overdue` endpoint to verify that overdue pending tasks are returned and completed tasks are excluded.

- **Actual Prompt Given to Code0:**

  Add a test in `backend/tests/task.test.js` for GET /api/smart/overdue. It should check that a past pending task is returned and a completed one is not.

- **How Code0 Helped:**

  Code0 inspected the existing backend test structure, overdue controller logic, routes, and test setup. It added a new test that creates two past-due tasks: one pending and one completed. It then sends a GET request to the overdue endpoint and checks that only the pending task appears in the response.

- **What I Independently Verified:**
  - Checked the new test in `backend/tests/task.test.js`.
  - Verified that the test creates a past pending task and a past completed task.
  - Verified that the test checks whether the pending task is included and the completed task is excluded.
  - Ran the targeted task test file and confirmed that all **6 tests passed**.
  - Ran the complete backend test suite using `npm test`.
  - Confirmed that all **12 tests passed with 0 failures**.

- **Final Outcome:**

  Successfully added and executed a test for the overdue tasks API. The test confirms that past pending tasks are returned while completed tasks are excluded. The complete backend test suite passed with 12 successful tests and no failures.