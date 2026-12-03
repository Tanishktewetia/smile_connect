# SmileConnect

Website for a dental clinic: patients can browse services, read the blog and book an appointment. Bookings go through a small Express API into Supabase Postgres.

**Live demo:** [smileconnect.vercel.app](https://smileconnect.vercel.app)

## Features

- **Appointment booking.** The form posts to `POST /api/appointments`, the API validates it and stores it in the `appointments` table.
- **Pages:** Home, About, Services, Blog (list and single post), Contact, Privacy Policy and Terms of Use.
- **WhatsApp and call buttons** for quick contact from mobile.
- **Responsive layout** built with Bootstrap 5 and SCSS.

## Tech stack

| Layer | Tools |
| --- | --- |
| Frontend | React 18, React Router 6, Bootstrap 5, SCSS |
| Backend | Node.js, Express 4 |
| Database | Supabase (PostgreSQL), schema in `backend/sql/Schema.sql` |
| Hosting | Vercel |

## Project structure

```text
src/
  pages/       Route-level pages (Home, About, Services, Blogs, Contact, legal)
  sections/    Page sections (banner, appointment, FAQ, gallery, location map...)
  components/  Shared UI
  services/    appointmentService.js: calls the booking API
backend/
  server.js    Express app: /health and /api/appointments
  src/         Routes, handler and Supabase client
  sql/         Database schema
```

## Run locally

Requires Node.js 18+ and a Supabase project.

```bash
# Frontend
npm install
npm start                 # http://localhost:3000

# Backend (in a second terminal)
cd backend
npm install
cp .env.example .env      # add SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY, ADMIN_API_TOKEN
npm run dev
```

Create the `appointments` table by running `backend/sql/Schema.sql` in the Supabase SQL editor.

For production, set `REACT_APP_API_URL` in Vercel to the deployed backend URL, and set `CORS_ORIGIN` on the backend to the site URL. `GET /api/appointments` returns patient data, so it requires `Authorization: Bearer <ADMIN_API_TOKEN>`.

## CI

Every pull request and push to `main` runs `.github/workflows/ci.yml`: a gitleaks secret scan of the full history, frontend tests and a strict build (lint warnings fail it), and backend API tests with a dependency audit. Vercel deploys a preview for each pull request and production from `main`.

## License

ISC. See [LICENSE](LICENSE).
