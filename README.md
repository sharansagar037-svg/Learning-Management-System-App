# LMS App (YouTube-Based)

Production-ready full-stack LMS with role-based auth, course management, enrollment, and lesson progress tracking using YouTube embed videos.

## Stack
- Frontend: React + Vite + Tailwind + React Router + Axios
- Backend: Node.js + Express + Prisma + JWT + bcrypt
- DB: MySQL (Aiven compatible)

## Features
- Auth: signup/login/logout/me with HTTP-only JWT cookie
- Roles: student, instructor, admin
- Course module: public list/details, instructor CRUD
- Section/Lesson module: ordered sections and lessons
- Enrollment: student enrollment with duplicate prevention
- Progress: mark completed, percentage calc, resume next lesson
- Learning page: YouTube embedded player + sidebar + progress UI

## Folder Structure
- `apps/backend` - REST API and Prisma schema
- `apps/frontend` - SPA client

## Setup
1. Copy env files:
   - `apps/backend/.env.example` -> `apps/backend/.env`
   - `apps/frontend/.env.example` -> `apps/frontend/.env`
2. Set `DATABASE_URL` in backend `.env` to your Aiven MySQL.
3. Install dependencies:
   - `npm install`
4. Generate Prisma client:
   - `npm run prisma:generate -w apps/backend`
5. Run migrations:
   - `npm run prisma:migrate -w apps/backend`
6. Seed users:
   - `npm run prisma:seed -w apps/backend`
7. Start dev servers:
   - Backend: `npm run dev:backend`
   - Frontend: `npm run dev:frontend`

## Default Seed Users
- admin@lms.com / Password@123
- instructor@lms.com / Password@123
- student@lms.com / Password@123

## API Endpoints
### Auth
- `POST /api/auth/signup`
- `POST /api/auth/login`
- `POST /api/auth/logout`
- `GET /api/auth/me`

### Courses
- `GET /api/courses`
- `GET /api/courses/:id`
- `POST /api/courses`
- `PUT /api/courses/:id`
- `DELETE /api/courses/:id`

### Sections
- `POST /api/sections`
- `GET /api/sections/:courseId`
- `PUT /api/sections/:id`
- `DELETE /api/sections/:id`

### Lessons
- `POST /api/lessons`
- `GET /api/lessons/:sectionId`
- `PUT /api/lessons/:id`
- `DELETE /api/lessons/:id`

### Enrollment
- `POST /api/enroll`
- `GET /api/enrollments/:studentId`

### Progress
- `POST /api/progress/complete`
- `GET /api/progress/:courseId/:studentId`

## YouTube Handling
- Only YouTube video IDs/URLs are stored in DB.
- Backend normalizes URL/input to `youtubeVideoId`.
- Frontend embeds with YouTube Iframe API.

## Test
- Backend tests:
  - `npm run test -w apps/backend`
