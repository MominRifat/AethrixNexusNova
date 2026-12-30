# Aethrix Nexus Nova

Company website and store for our IT services, with an admin panel. Built with Next.js 16, React 19, Tailwind CSS 4, Three.js and SQLite (libSQL).

Design rules are in `PROJECT_RULES.md`; colours and motion are in `src/app/globals.css`.

---

## 🛠️ Quick Start & Local Setup

### 1. Prerequisites
* Node.js v20+ 
* npm v10+

### 2. Installation
```bash
# Clone the repository
git clone <repository-url>
cd AethrixNexusNova

# Install dependencies
npm install

# Copy environment placeholders
cp .env.example .env.local
```

### 3. Development Server
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser.

### 4. Production Build & Linting
```bash
# Type check and lint codebase
npm run lint

# Production build with Turbopack
npm run build

# Start production server
npm run start
```

---

## Admin panel

Create your login once. It asks for an email and a password:

```bash
npm run admin:create
```

Then open [http://localhost:3000/admin](http://localhost:3000/admin). Run the same command again to reset a forgotten password.

Customers never pay on the website. They either order at the listed price, or write their own price on a product page and wait for a call. Both arrive under Orders in the panel, where you save the final price you agreed.

From the panel you can manage orders, messages, products, categories, the home slider, home banners, services, case studies, moving logos, reviews, questions, team and site settings.

### Database

On your own computer everything is saved in `data/aethrix.db`. That file is not in git.

Vercel wipes its disk, so a hosted database is required there:

1. In the Vercel project open **Storage**, add **Turso** and connect it. It fills in `TURSO_DATABASE_URL` and `TURSO_AUTH_TOKEN` by itself. (Any other libSQL database works too: set `DATABASE_URL` and `DATABASE_AUTH_TOKEN`.)
2. Under **Settings > Environment Variables** add `ADMIN_EMAIL`, `ADMIN_PASSWORD` (at least 10 characters), `EMAIL_HOST_USER` and `EMAIL_HOST_PASSWORD`.
3. Redeploy. Tables, first content and the admin login are made on the first visit. Then remove `ADMIN_PASSWORD`.

Until a database or email is connected, the forms tell visitors to email you instead of losing their message.

Every push to `main` is put live by Vercel.

With Docker, the database stays in the `site_data` volume.

---

## Where things are

```text
src/app/(site)/        Public pages: home, products, cart, services, case studies, about, contact
src/app/admin/         Admin pages and their server actions
src/app/media/         Pictures uploaded in the admin panel
src/components/store/  Slider, product cards, gallery, filters
src/components/admin/  Admin forms and menu
src/lib/db.ts          Tables and queries
src/lib/seed.ts        First content for an empty database
src/lib/auth.ts        Login, sessions, passwords
src/lib/admin/         Which fields each admin section has
```

---

## Still edited in code

### Project estimator & Budget Ranges
Edit `src/lib/estimator-config.ts`:
* Customize project categories in `PROJECT_TYPES`.
* Update scale multipliers in `SCALE_TIERS`.
* Adjust indicative price brackets in `BUDGET_BANDS`.

---

## 🔒 Security & Performance Hardening

* **Security Headers**: Configured in `next.config.ts` (CSP, Strict-Transport-Security, X-Frame-Options, X-Content-Type-Options).
* **Bot Protection**: Honeypot field and in-memory rate limiting applied to `/api/lead` and `/api/architect`.
* **Zero Leakage**: No server-side API keys (`GEMINI_API_KEY`, `DJANGO_LEAD_TOKEN`) are exposed to client bundles.
* **3D Fallback Safety**: WebGL disabled, low-power mobile devices, and `prefers-reduced-motion` automatically swap the 3D Canvas for an optimized pure-CSS static fallback.
* **Memory Management**: Canvas render loop pauses (`frameloop="never"`) when scrolled off-screen via `IntersectionObserver`.

---

## 📜 License
Proprietary & Confidential. All rights reserved by **Aethrix Nexus Nova**.
