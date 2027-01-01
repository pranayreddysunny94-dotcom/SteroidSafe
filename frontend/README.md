# SteroidSafe – Steroid Abuse Awareness and Safe Fitness Education Platform

> **“Train Smart. Stay Strong. Protect Your Health.”**

## 1. Project Overview

**SteroidSafe** is a modern, responsive, frontend-only educational web application built with React and Vite. It raises awareness about anabolic-androgenic steroid misuse among college students, gym enthusiasts, young adults, athletes, and fitness beginners, while promoting safe, sustainable fitness practices grounded in structured training, balanced nutrition, recovery, and credible health information.

**Educational Disclaimer:** SteroidSafe is strictly an educational awareness tool. It does not diagnose medical conditions, prescribe treatments, provide steroid dosage/cycle instructions, or replace guidance from qualified healthcare professionals.

---

## 2. Problem Statement

Non-medical anabolic steroid misuse is frequently influenced by social media ideals, peer pressure, unrealistic body expectations, competitive sports pressure, and misleading fitness advice. Many young adults encounter exaggerated transformation claims before encountering clear, non-judgmental health education about potential cardiovascular, liver, hormonal, reproductive, dermatological, adolescent, and mental-health risks.

---

## 3. Project Objectives

- Increase awareness about anabolic steroid misuse and why it matters.
- Clearly distinguish supervised medical treatment from unsupervised non-medical misuse.
- Educate visitors about potential health risks while emphasizing individual variability.
- Challenge widespread fitness misconceptions using interactive learning tools.
- Promote safe, sustainable fitness habits and weekly routine planning.
- Encourage evidence-based decision-making using verified public-health resources.

---

## 4. Main Features

- **Responsive Multi-Page Architecture:** 12 routed views with sticky navigation, active route highlighting, dropdown menu, mobile drawer, and custom 404 page.
- **Light & Dark Theme Support:** Persistent theme toggle saved in browser `LocalStorage`.
- **Interactive Health Risk Explorer:** Clickable inline SVG human body-system diagram synced with 7 detailed health-risk categories.
- **Interactive Myth vs Fact Challenge:** 16 researched statements with instant feedback, explanations, score tracking, progress bar, and local best score.
- **Advanced Awareness Quiz:** 24 questions across 5 categories and 3 difficulty levels (Beginner, Intermediate, Advanced) with immediate explanations, results summary, local attempt history, and **jsPDF** participation certificate generation.
- **Safe Fitness Planner:** Education tabs for Training, Nutrition, and Recovery, Do's & Don'ts checklist, and a full CRUD **Monday–Sunday weekly activity planner** stored locally.
- **Searchable Knowledge Centre:** Real-time client-side search across topics, risks, myths, FAQs, and glossary entries, plus 14 expandable FAQ accordions and verified links to WHO, NHS, NIDA/NIH, MedlinePlus, Mayo Clinic, and CDC.
- **Awareness Dashboard:** Real `LocalStorage`-driven analytics using **Recharts** (bar, line, donut, weekly activity, and feedback category charts) with honest empty states when no local data exists.
- **Local Feedback Module:** Form validation via **React Hook Form**, interactive 1–5 star rating, toast notifications, local entry history, and deletion controls.
- **Google Forms Participation Hub (`/participate`):** Dedicated integration for three separate official Google Forms — Awareness Survey (`/participate/survey`), User Registration (`/participate/register`), and Website Feedback (`/participate/feedback`) — with responsive iframe embeds, secure new-tab fallbacks, privacy notices, question blueprints, and centralized URL configuration in `src/config/googleFormsConfig.js` (or `.env`). See [GOOGLE_FORMS_SETUP.md](./GOOGLE_FORMS_SETUP.md).
- **Frontend-Only Demo Authentication (`/login`, `/register`, `/forgot-password`, `/account`, `/profile`):** React Context session management with `Remember me` (`LocalStorage` vs `SessionStorage`), protected routes, salted Web Crypto SHA-256 hashing (no plain-text passwords stored), simulated forgot-password flow, personalized User Dashboard, and Profile Management.
- **Admin Registration Verification Demo (`/admin/login`, `/admin/dashboard`):** Separate admin auth context and protected dashboard to search, filter, inspect, approve, reject, and add internal review notes to browser-local registration records (`Pending Verification`, `Approved`, `Rejected`). Users see their live local verification status on `/account`.

---

## 5. Technology Stack

| Technology | Role |
| --- | --- |
| **React 18 + Vite** | Component-based frontend UI and fast development/production bundling |
| **JavaScript (ES6+), HTML5, CSS3** | Core application logic, semantic markup, and custom responsive design system |
| **React Router DOM** | Multi-page client-side routing |
| **Lucide React** | Clean, accessible icons |
| **Recharts** | Responsive dashboard visualizations |
| **Framer Motion** | Smooth UI animations and view transitions |
| **React Hook Form** | Form state management and validation |
| **jsPDF** | Browser-side PDF quiz participation certificate generation |
| **React Toastify** | Lightweight user notifications |
| **Browser LocalStorage** | Local persistence without a backend server or external database |

---

## 6. Application Modules

1. **Home** (`/`) – Hero, awareness introduction, highlights, risk preview, misuse causes, myth preview, safe fitness preview, quiz promo, and final CTA.
2. **About Steroid Abuse** (`/about`) – Definitions, medical uses vs misuse, supervised vs unsupervised comparison table, misconceptions, and target audience.
3. **Health Risk Explorer** (`/health-risks`) – Interactive human body diagram covering Cardiovascular, Liver, Hormonal, Reproductive, Mental/Emotional, Skin/Hair, and Adolescent health.
4. **Causes & Risk Factors** (`/causes`) – 7 key contributing factors and protective decision-making strategies.
5. **Myth vs Fact Challenge** (`/myth-fact`) – 16 interactive statements with instant feedback.
6. **Awareness Quiz** (`/quiz`) – 3 difficulty levels, 24 questions, instant feedback, results summary, local history, and PDF certificate.
7. **Safe Fitness Planner** (`/safe-fitness`) – Training/Nutrition/Recovery guidance, editable weekly planner, and Do's & Don'ts.
8. **Resources & Knowledge Centre** (`/resources`) – Live search, 14 FAQs, glossary, and verified health authorities.
9. **Awareness Dashboard** (`/dashboard`) – Real local activity charts and summary statistics.
10. **Feedback & Suggestions** (`/feedback`) – Validated feedback form with local entry management.
11. **Project Information** (`/project-info`) – Problem statement, objectives, stack, architecture diagram, and scope.
12. **404 Not Found** (`*`) – Custom fallback page for invalid routes.

---

## 7. Folder Structure

```text
SteroidSafe/
├── public/
│   ├── images/
│   │   ├── hero-fitness.jpg
│   │   ├── medical-awareness.jpg
│   │   └── safe-nutrition.jpg
│   ├── favicon.svg
│   └── logo.svg
├── src/
│   ├── components/
│   │   ├── Accordion.jsx
│   │   ├── BrandLogo.jsx
│   │   ├── Button.jsx
│   │   ├── ErrorBoundary.jsx
│   │   ├── FeatureCard.jsx
│   │   ├── Footer.jsx
│   │   ├── Hero.jsx
│   │   ├── IconRenderer.jsx
│   │   ├── MythFactCard.jsx
│   │   ├── Navbar.jsx
│   │   ├── ProgressBar.jsx
│   │   ├── QuizQuestion.jsx
│   │   ├── RiskCard.jsx
│   │   ├── ScrollToTop.jsx
│   │   ├── SearchBar.jsx
│   │   ├── StatCard.jsx
│   │   └── ThemeToggle.jsx
│   ├── data/
│   │   ├── causes.js
│   │   ├── faqs.js
│   │   ├── healthRisks.js
│   │   ├── mythsFacts.js
│   │   ├── quizQuestions.js
│   │   └── resources.js
│   ├── hooks/
│   │   ├── useLocalStorage.js
│   │   └── useTheme.js
│   ├── pages/
│   │   ├── About.jsx
│   │   ├── Causes.jsx
│   │   ├── Dashboard.jsx
│   │   ├── Feedback.jsx
│   │   ├── HealthRisks.jsx
│   │   ├── Home.jsx
│   │   ├── MythFact.jsx
│   │   ├── NotFound.jsx
│   │   ├── ProjectInfo.jsx
│   │   ├── Quiz.jsx
│   │   ├── Resources.jsx
│   │   └── SafeFitness.jsx
│   ├── styles/
│   │   ├── components.css
│   │   ├── global.css
│   │   ├── pages.css
│   │   └── responsive.css
│   ├── utils/
│   │   ├── certificateUtils.js
│   │   ├── quizUtils.js
│   │   └── storage.js
│   ├── App.jsx
│   └── main.jsx
├── index.html
├── package.json
├── vite.config.js
└── README.md
```

---

## 8. System Architecture

```text
React Components
        ↓
Pages and Modules
        ↓
JavaScript Logic & Static Datasets
        ↓
Browser LocalStorage
        ↓
User Interface
```

---

## 9. Installation & Execution Commands

### Prerequisites
- Node.js (v18+ recommended)
- npm

### Install Dependencies
```bash
npm install
```

### Run Development Server
```bash
npm run dev
```

### Build for Production
```bash
npm run build
```

### Preview Production Build Locally
```bash
npm run preview
```

---

## 10. Testing Approach

The application is validated across:
- **Build & Static Verification:** Production bundling via `npm run build` to confirm zero missing imports, syntax errors, or broken asset paths.
- **Interactive Browser QA:** Testing navigation routes, mobile menu, Health Risk Explorer markers, Myth vs Fact evaluation, Quiz scoring/restart/history/certificate flow, Weekly Fitness Planner CRUD + LocalStorage persistence, live Resources search, Feedback validation/storage, Dashboard empty & populated Recharts rendering, theme persistence, and 404 fallback.
- **Responsive Layout Check:** Verifying clean presentation across desktop, tablet, and mobile viewports without horizontal overflow.

---

## 11. Limitations

- **Frontend-Only:** No backend server, authentication server, or centralized database.
- **Demo Authentication Only (Not Production Security):** The login/registration module uses browser storage and client-side salted SHA-256 hashing purely to demonstrate auth flows without saving plain-text passwords. **It is NOT secure for real-world accounts.** Production authentication requires a trusted backend server, strong server-side password hashing (e.g., Argon2, bcrypt, or scrypt), HTTPS, rate limiting, and HttpOnly server-side session management.
- **Browser-Local Data:** Quiz history, fitness planner activities, theme preference, demo accounts, and local feedback entries remain only inside the user's current browser.
- **No External Submission (Local Demo):** Local feedback is never sent to an external administrator; only the optional official Google Forms on `/participate` submit externally via Google.
- **No Real Email Delivery:** The Forgot Password flow demonstrates the UX locally and does not send emails.
- **Demo Admin Verification Only:** Separate `/admin/login` and `/admin/dashboard` routes demonstrate review workflows inside a single browser's `LocalStorage` only. **Frontend-only admin access is NOT secure.** Real multi-user verification requires a trusted backend, role-based access control (RBAC), and a shared database.
- **Google Forms Separation:** Google Forms registrations (`/participate/register`) remain completely separate and do **not** automatically appear in the local Admin Verification Dashboard unless a supported backend API integration is implemented.
- **Educational Scope Only:** No medical diagnosis, treatment advice, or official clinical/government integration.
- **Certificate Scope:** Generated PDF certificates represent voluntary educational participation only—not medical qualification or accreditation.

---

## 12. Future Enhancements

- Printable weekly safe fitness summary export (PDF).
- Additional multilingual awareness modules for broader student accessibility.
- Optional export/import of local JSON backups for the weekly planner and quiz history.
- Expanded interactive case-scenario learning modules reviewed by medical educators.
