# SteroidSafe – Steroid Abuse Awareness and Safe Fitness Platform

> **“Train Smart. Stay Strong. Protect Your Health.”**

**SteroidSafe** is a clean, **frontend-only React + Vite** educational web application designed to raise awareness about anabolic steroid misuse among students, gym enthusiasts, athletes, and fitness-conscious individuals. It runs **100% in the browser** with **no backend server and no database**, and is ready for **Vercel** static deployment.

---

## Main Modules

1. **Home & Awareness (`/`)** – Hero (`"Build Strength. Protect Your Health."`), concise module cards, short awareness overview, quiz CTA, and educational disclaimer.
2. **Health Risks & Awareness (`/health-risks`)** – Basics of anabolic steroids, medical use vs. non-medical misuse, interactive SVG body-system explorer (7 systems), 5 common causes of misuse, and disclaimer.
3. **Awareness Quiz (`/quiz`)** – 10 multiple-choice questions, one at a time, progress bar, immediate answer feedback with explanation, final score percentage, restart, and browser-local quiz history (`LocalStorage`).
4. **Safe Fitness (`/safe-fitness`)** – Training, Nutrition, Recovery, Do's & Don'ts comparison, and a sample beginner-friendly weekly routine.
5. **User Registration & Login Demo (`/register`, `/login`, `/account`, `/profile`)** – **Frontend-only demonstration** using React Context + `LocalStorage` with salted Web Crypto `SHA-256` hashing (never plain-text passwords). Clearly labeled as a demo — **not** real secure user accounts.
6. **Admin Verification Demo (`/admin/login`, `/admin/dashboard`)** – Separate **browser-local demonstration** allowing search, status filtering, approve/reject decisions, review notes, and local verification history. **Cannot** see or review registrations from other devices or browsers.
7. **Google Forms Hub (`/participate`)** – Three separate official Google Forms cards (**Awareness Survey**, **User Registration**, **Website Feedback**) with responsive iframe embedding configured through environment variables (no invented URLs; completely independent from local demo registrations).

---

## Technology Stack

- **Frontend:** React 18, Vite, JavaScript (ES6+), HTML5, CSS3
- **Routing & UI:** React Router DOM, Lucide React, Framer Motion, React Toastify
- **Local Storage:** Theme preference, quiz history, demo accounts (salted `SHA-256` hashes), and local verification status records
- **External Service:** Official Google Forms (configured via `VITE_GOOGLE_FORM_*` env vars)

---

## Project Structure

```text
SteroidSafe/
├── frontend/
│   ├── public/               # Brand SVGs, images, SPA _redirects
│   ├── src/
│   │   ├── components/       # Reusable UI & route guards
│   │   ├── config/           # Google Forms URL config
│   │   ├── context/          # AuthContext & AdminAuthContext (local demo)
│   │   ├── data/             # Static educational datasets & quiz bank
│   │   ├── hooks/            # useLocalStorage & useTheme
│   │   ├── pages/            # 6 main modules + Google Forms hub
│   │   ├── styles/           # Design system CSS
│   │   ├── utils/            # Hashing, quiz, registration & storage helpers
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── vercel.json           # SPA rewrite config for Vercel
│   ├── package.json
│   ├── index.html
│   └── .env.example
├── docs/
│   └── ARCHITECTURE.md
├── .gitignore
└── README.md
```

---

## Local Setup & Commands

```powershell
cd frontend
npm install
npm run dev      # Local dev server at http://localhost:5173
npm run build    # Production bundle in frontend/dist
npm run preview  # Preview production bundle locally
```

### Configuring Google Forms URLs
Copy `frontend/.env.example` to `frontend/.env` and paste your real official Google Forms URLs (or update `frontend/src/config/googleFormsConfig.js`). See `frontend/GOOGLE_FORMS_SETUP.md`.

---

## Deploying to Vercel

1. Import the repository in [Vercel](https://vercel.com/new).
2. Set **Root Directory** to `frontend`.
3. Vercel automatically uses:
   - Build Command: `npm run build`
   - Output Directory: `dist`
   - SPA Routing: `frontend/vercel.json` (`/(.*) -> /index.html`)
4. Optionally add your `VITE_GOOGLE_FORM_*` variables under **Project Settings → Environment Variables**.

---

## Important Limitations

- **Frontend-only architecture:** There is no backend server, REST API, or database.
- **Demo authentication only:** `LocalStorage` login/registration is purely for educational demonstration and does **not** provide real production account security.
- **Single-browser admin demo:** Admin verification only manages demo records created inside the same browser — it cannot review registrations from other users or devices.
- **Google Forms independence:** Google Forms responses remain in Google Forms and do not automatically appear in the local admin demo.
- **Educational content only:** Does not diagnose conditions, prescribe diets or medications, or replace qualified healthcare professionals.
