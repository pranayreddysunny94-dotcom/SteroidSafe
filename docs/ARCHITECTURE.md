# SteroidSafe Frontend-Only Architecture

SteroidSafe runs completely inside the web browser with **no backend server and no database**.

- **UI & Routing:** React 18 + Vite + React Router DOM (`/* -> /index.html` via `vercel.json` / `_redirects`)
- **Educational Content:** Static JavaScript datasets under `frontend/src/data/`
- **Local Demo State:** Browser `LocalStorage` stores theme preference, quiz history, demo user accounts (salted Web Crypto `SHA-256` hashes — never plain text), demo admin account, and local verification status records.
- **External Service:** Three independent official Google Forms configured via `frontend/src/config/googleFormsConfig.js` or `VITE_GOOGLE_FORM_*` environment variables.
