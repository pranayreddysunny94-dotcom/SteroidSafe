# SteroidSafe – Full-Stack Steroid Abuse Awareness & Safe Fitness Platform

> **“Train Smart. Stay Strong. Protect Your Health.”**

SteroidSafe is a complete full-stack web application built with **React + Vite** (`frontend/`), **Spring Boot 3.4 + Spring Security + JWT** (`backend/`), and **MySQL 8** (`backend/database/schema.sql`).

## Project Structure

```text
SteroidSafe/
├── backend/                  # Spring Boot 3.4 (Java 21, Maven, MySQL, JPA, Security, JWT)
│   ├── database/schema.sql   # Standalone MySQL 8 DDL script (7 tables)
│   ├── .env.example          # Environment variable template (no real secrets)
│   ├── pom.xml
│   └── src/
│       ├── main/java/com/steroidsafe/
│       │   ├── config/       # DataInitializer (quiz seed + env-var admin bootstrap)
│       │   ├── controller/   # REST controllers (thin delegation layer)
│       │   ├── dto/          # Validated request/response Java records
│       │   ├── entity/       # JPA entities & enums
│       │   ├── exception/    # Centralized @RestControllerAdvice error handling
│       │   ├── repository/   # Spring Data JPA repositories
│       │   ├── security/     # BCrypt, JWT service, HttpOnly cookie filter, CORS
│       │   └── service/      # Business logic layer
│       ├── main/resources/application.yml
│       └── test/             # End-to-end Spring Boot MockMvc integration tests (H2)
├── frontend/                 # React 18 + Vite + Axios + Recharts + Framer Motion
│   ├── .env.example
│   ├── GOOGLE_FORMS_SETUP.md
│   └── src/api/              # Axios client & API service modules
└── docs/
    ├── API_DOCUMENTATION.md
    └── SteroidSafe.postman_collection.json
```

## Authentication & Security Architecture

- **Passwords:** Hashed exclusively on the server using **BCrypt** (`BCryptPasswordEncoder`). Never stored or returned in plain text or hash form via APIs.
- **JWT in HttpOnly Cookie:** On `/api/auth/register` or `/api/auth/login`, Spring Boot issues a signed JWT in an `HttpOnly`, `SameSite=Lax` cookie (`steroidsafe_token`). No JWT or password is stored in `LocalStorage`. Postman / API clients can also pass `Authorization: Bearer <token>`.
- **Role-Based Authorization:** Public registration always assigns `ROLE_USER` and `PENDING` status. Only `ROLE_ADMIN` can access `/api/admin/**` (approve/reject users, view audit logs, dashboard stats, all feedback, quiz statistics).
- **Initial Admin Bootstrap:** Never hardcoded in frontend code or Git. Set environment variables before starting the backend to create the first `ADMIN` account automatically if it does not yet exist:
  ```powershell
  $env:INITIAL_ADMIN_NAME="SteroidSafe Admin"
  $env:INITIAL_ADMIN_EMAIL="admin@yourdomain.com"
  $env:INITIAL_ADMIN_PASSWORD="YourStrongAdminPassword1!"
  ```
- **Server-Evaluated Quizzes:** `GET /api/quizzes/questions` intentionally omits `correctOption` and `explanation`. Answers are scored strictly inside `POST /api/quizzes/submit`.

## Local Setup & Execution

### 1. MySQL Database
1. Ensure MySQL 8 is running locally on port `3306`.
2. Optionally execute `backend/database/schema.sql` (Hibernate `ddl-auto=update` also creates tables automatically if the DB is reachable).

### 2. Backend (`Spring Boot`)
Set your MySQL & security environment variables (see `backend/.env.example`):
```powershell
cd backend
$env:DB_USERNAME="root"
$env:DB_PASSWORD="your_mysql_password"
$env:JWT_SECRET="replace-with-a-random-secret-key-at-least-32-chars"
$env:INITIAL_ADMIN_EMAIL="admin@yourdomain.com"
$env:INITIAL_ADMIN_PASSWORD="YourStrongAdminPassword1!"
mvn spring-boot:run
```
API runs at `http://localhost:9090/api`. Health check: `GET http://localhost:9090/api/health`.

### 3. Frontend (`React + Vite`)
```powershell
cd frontend
npm install
npm run dev
```
UI runs at `http://localhost:5173`. Copy `frontend/.env.example` to `frontend/.env` if you customize `VITE_API_BASE_URL` or add official Google Form URLs.

## Google Forms Separation

The **Participate** hub (`/participate`) keeps all three Google Forms (**Awareness Survey**, **User Registration**, **Feedback Form**) separate from MySQL registration. Responses submitted to Google Forms do **not** automatically enter MySQL unless a separately configured Google Sheets API or Google Apps Script webhook integration is deployed on the server. See `frontend/GOOGLE_FORMS_SETUP.md`.

## Testing & Verification

- **Backend Integration Tests (MockMvc + H2):**
  ```powershell
  cd backend
  mvn test
  ```
  Covers registration, duplicate email rejection (`409`), invalid login (`401`), HttpOnly JWT cookie, invalid token (`401`), `USER` blocked from `/api/admin/**` (`403`), quiz answer hiding + server-side scoring + history, anonymous & user feedback, fitness plan CRUD, admin approval + audit log, and dashboard aggregations.
- **Postman Collection:** Import `docs/SteroidSafe.postman_collection.json`.
- **Frontend Production Build:**
  ```powershell
  cd frontend
  npm run build
  ```
