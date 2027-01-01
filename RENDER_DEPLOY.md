# Deploying SteroidSafe on Render

This repository ships with a Render Blueprint (`render.yaml`), a multi-stage Spring Boot `Dockerfile`, and SPA fallback routing for the React/Vite static site.

> **Database Note:** Render natively hosts PostgreSQL, not MySQL. Because SteroidSafe uses **MySQL 8**, create a hosted MySQL database first (for example on **Aiven for MySQL**, **TiDB Cloud Serverless**, or **Railway MySQL**) and copy its JDBC URL, username, and password.

---

## Step 1: Push Your Code to GitHub

Make sure you do **NOT** commit `.env` files or real passwords.

```powershell
git add .
git commit -m "Prepare SteroidSafe for Render deployment"
git push origin main
```

---

## Step 2: Deploy via Render Blueprint (`render.yaml`)

1. Sign in to [Render](https://dashboard.render.com).
2. Click **New → Blueprint** and select your **SteroidSafe** GitHub repository.
3. Render detects both services automatically:
   - **`steroidsafe-backend`** (Docker Web Service, `rootDir: backend`, health check `/api/health`)
   - **`steroidsafe-frontend`** (Static Site, `rootDir: frontend`, build `npm install && npm run build`, publish `dist`)

---

## Step 3: Fill in Required Environment Variables

### Backend (`steroidsafe-backend`)
| Key | Example Value |
| --- | --- |
| `DB_URL` | `jdbc:mysql://<HOST>:4000/steroidsafe?createDatabaseIfNotExist=true&useSSL=true&requireSSL=true&enabledTLSProtocols=TLSv1.2,TLSv1.3&serverTimezone=UTC` |
| `DB_USERNAME` | your MySQL user |
| `DB_PASSWORD` | your MySQL password |
| `CORS_ALLOWED_ORIGINS` | `https://steroidsafe-frontend.onrender.com` *(exact frontend URL, no trailing slash)* |
| `INITIAL_ADMIN_EMAIL` | `admin@yourdomain.com` |
| `INITIAL_ADMIN_PASSWORD` | strong admin password (hashed with BCrypt on first boot) |

Already pre-configured in `render.yaml`:
- `PORT=9090`
- `JWT_SECRET` (auto-generated securely by Render)
- `COOKIE_SECURE=true` and `COOKIE_SAME_SITE=None` (required so **HttpOnly JWT cookies** work across separate `*.onrender.com` frontend/backend domains!)

### Frontend (`steroidsafe-frontend`)
| Key | Example Value |
| --- | --- |
| `VITE_API_BASE_URL` | `https://steroidsafe-backend.onrender.com/api` *(exact backend URL + `/api`)* |
| `VITE_GOOGLE_FORM_*` | Optional official Google Form URLs |

> **Important:** After setting `VITE_API_BASE_URL`, trigger **Manual Deploy → Clear build cache & deploy** on `steroidsafe-frontend` so Vite bakes the live backend URL into the static bundle.

---

## Step 4: Verify Live Deployment

1. Open `https://<your-backend>.onrender.com/api/health` → confirm `"status": "UP"`.
2. Open `https://<your-frontend>.onrender.com` → register a test account, refresh the page (confirms HttpOnly cookie session), take a quiz, and sign in to `/admin/login` with your `INITIAL_ADMIN_EMAIL` account.
3. On Render's free tier, the backend sleeps after inactivity — the first request after idle may take ~30–60 seconds to wake up.
