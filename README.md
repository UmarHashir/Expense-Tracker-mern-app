# Expense Tracker — MERN Stack

A full-stack personal finance app for tracking income and expenses, setting category budgets, visualizing spending, and working toward savings goals.

**Live demo:** https://expense-tracker-mern-app-ten.vercel.app/

> **Try it instantly:** open the live demo and click **Explore Demo** on the login page. No account needed — you will be signed into a demo account with sample income, expenses, budgets, and goals. Demo data resets on every demo login.

## Screenshots

<!-- Add screenshots to docs/screenshots/ and reference them here. -->

| Dashboard | Analytics | Budgets |
| --- | --- | --- |
| ![Dashboard](docs/screenshots/dashboard.png) | ![Analytics](docs/screenshots/analytics.png) | ![Budgets](docs/screenshots/budgets.png) |

| Expenses | Goals | Login / Demo |
| --- | --- | --- |
| ![Expenses](docs/screenshots/expenses.png) | ![Goals](docs/screenshots/goals.png) | ![Login](docs/screenshots/login.png) |

## Features

- **Authentication** — register/login with JWT, protected routes, profile management
- **One-click demo** — seeded demo account with realistic sample data, reset on each demo login
- **Expense tracking** — create, edit, delete, search, and filter expenses by category and date range; payment methods (Cash, Card, Bank, JazzCash, EasyPaisa); recurring expenses
- **Income tracking** — multiple income sources with recurring support
- **Budgets** — monthly per-category budgets with progress overview
- **Savings goals** — goal targets, saved amounts, deadlines, and add-savings flow
- **Analytics** — income vs. expense charts, category breakdowns, monthly cash-flow, recent transactions, and spending insights
- **Monthly summary** — aggregated income/expense totals per month
- **Receipt uploads** — image uploads via Cloudinary
- **Dark mode** — theme toggle with persisted preference
- **Responsive UI** — React + Tailwind CSS, works on mobile and desktop

## Tech Stack

| Layer | Technologies |
| --- | --- |
| Frontend | React 19, Vite, React Router, TanStack Query, Tailwind CSS 4, Recharts, Framer Motion, React Hot Toast, Axios |
| Backend | Node.js, Express 5, MongoDB + Mongoose, JWT (jsonwebtoken), bcryptjs, Multer + Cloudinary |
| Deployment | Frontend on Vercel, API on a Node host (e.g. Render), MongoDB Atlas |

## Project Structure

```
expense-tracker-mern-app/
├── client/            # React + Vite frontend (Vercel)
│   ├── vercel.json    # SPA fallback rewrites
│   └── src/
│       ├── api/       # Axios API modules
│       ├── components/
│       ├── context/   # Auth, finance, budget, goal providers
│       ├── hooks/     # React Query hooks
│       └── pages/     # Dashboard, Expenses, Income, Budget, Goals, Login, Register, Profile
├── server/            # Express API
│   ├── config/        # MongoDB + Cloudinary config
│   ├── controllers/
│   ├── middleware/    # JWT auth guard
│   ├── models/        # User, Expense, Income, Budget, Goal
│   ├── routes/
│   ├── scripts/       # seedDemo.js
│   └── utils/         # demoData.js (demo seed/reset)
└── docs/screenshots/  # README screenshots
```

## Getting Started

### Prerequisites

- Node.js 18+
- MongoDB (local or Atlas)

### 1. Backend

```bash
cd server
npm install
cp .env.example .env   # fill in your values
npm run dev            # or: npm start
```

### 2. Frontend

```bash
cd client
npm install
cp .env.example .env   # set VITE_API_URL
npm run dev
```

The frontend runs on `http://localhost:5173` and expects the API base URL (including `/api`) in `VITE_API_URL`, e.g. `http://localhost:5000/api`.

### 3. Demo data (optional)

The demo account is created automatically the first time someone uses **Explore Demo**. To seed/reset it manually:

```bash
cd server
npm run seed:demo
```

Demo account (sample data only, reset on every demo login):

- Email: `demo@expensetracker.app`
- Password: `demo1234` (override with `DEMO_USER_PASSWORD`)

## Environment Variables

Names only — never commit real values. See `server/.env.example` and `client/.env.example`.

**Server (`server/.env`)**

| Variable | Purpose |
| --- | --- |
| `MONGO_URI` | MongoDB connection string |
| `JWT_SECRET` | Secret used to sign JWTs |
| `PORT` | API port (default `5000`) |
| `CLOUDINARY_CLOUD_NAME` | Cloudinary cloud name (receipt uploads) |
| `CLOUDINARY_API_KEY` | Cloudinary API key |
| `CLOUDINARY_API_SECRET` | Cloudinary API secret |
| `DEMO_LOGIN_ENABLED` | Optional. Set to `false` to disable one-click demo login |
| `DEMO_USER_PASSWORD` | Optional. Overrides the default demo password |

**Client (`client/.env`)**

| Variable | Purpose |
| --- | --- |
| `VITE_API_URL` | API base URL including `/api`, e.g. `https://your-api.example.com/api` |

## API Overview

Base URL: `/api`. All routes except auth register/login/demo require `Authorization: Bearer <token>`.

| Method | Endpoint | Description |
| --- | --- | --- |
| POST | `/auth/register` | Create account, returns JWT |
| POST | `/auth/login` | Login, returns JWT |
| POST | `/auth/demo` | One-click demo login (seeds/resets sample data) |
| GET | `/auth/me` | Current user |
| PUT | `/auth/profile` | Update name/avatar |
| GET | `/expenses` | List expenses (supports `?search=` and `?category=`) |
| POST | `/expenses` | Create expense |
| GET | `/expenses/summary/monthly` | Monthly income/expense summary |
| GET / PUT / DELETE | `/expenses/:id` | Get, update, delete an expense |
| GET / POST | `/income` | List / create income |
| PUT / DELETE | `/income/:id` | Update / delete income |
| GET / POST | `/budgets` | List / create budgets |
| DELETE | `/budgets/:id` | Delete budget |
| GET / POST | `/goals` | List / create savings goals |
| PUT / DELETE | `/goals/:id` | Update / delete goal |
| PUT | `/goals/:id/save` | Add savings to a goal |
| POST | `/upload` | Upload a receipt image (multipart `image`) |
| GET | `/health` | API health check |

## Deployment Notes

- **Frontend (Vercel):** set the project root directory to `client/`. `client/vercel.json` rewrites all routes to `index.html` so deep links like `/login` and `/expenses` work on refresh. Set `VITE_API_URL` to the deployed API URL.
- **Backend:** deploy `server/` to any Node host, set the server env vars above, and make sure CORS allows the frontend origin (the API currently uses permissive CORS).
- **Demo:** no extra step required — the first **Explore Demo** click seeds the demo account. Run `npm run seed:demo` if you want to pre-seed or reset it manually.

## Author

Built by [Umar Hashir](https://github.com/UmarHashir) — Full Stack Developer (Node.js, React.js, Next.js, Flutter).
