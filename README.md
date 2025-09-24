# Employee Management Frontend

This is a Vite + React + Tailwind frontend that connects directly to your backend.

Instructions:
1. Copy `.env.example` to `.env` and set `VITE_API_URL` to your backend (e.g. http://localhost:5000/api)
2. Install dependencies: `npm install`
3. Run dev server: `npm run dev`

The app expects these backend endpoints (you provided controllers earlier):
- POST /api/auth/login
- POST /api/auth/register (optional)
- GET /api/employees
- POST /api/employees
- PUT /api/employees/:id
- DELETE /api/employees/:id
- GET /api/employees/profile
- GET/POST /api/attendance
- GET/POST /api/leaves, PUT /api/leaves/:id/approve, PUT /api/leaves/:id/reject
- GET/POST /api/notifications, PUT /api/notifications/:id/read
- GET/POST /api/payroll, PUT /api/payroll/:id/generate, GET /api/payroll/payslips

Make sure your backend CORS allows the Authorization header.
