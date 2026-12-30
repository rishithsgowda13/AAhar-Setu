<div align="center">
  <img src="./public/donor/logo.png" width="88" alt="Aahara Setu Logo" />
  <h1>🍱 Aahara Setu</h1>
  <p><strong>Surplus food redistribution network</strong></p>
  <p>A role-isolated web platform connecting surplus food donors with NGOs, shelters, and admin verifiers through real-time Supabase sync, interactive Leaflet pickup maps, and deterministic meal-pair matching.</p>

  <p>
    <a href="https://react.dev/"><img src="https://img.shields.io/badge/React-19-20232A?style=for-the-badge&logo=react&logoColor=61DAFB" alt="React 19" /></a>
    <a href="https://www.typescriptlang.org/"><img src="https://img.shields.io/badge/TypeScript-6-3178C6?style=for-the-badge&logo=typescript&logoColor=white" alt="TypeScript 6" /></a>
    <a href="https://vite.dev/"><img src="https://img.shields.io/badge/Vite-8-646CFF?style=for-the-badge&logo=vite&logoColor=FFD62E" alt="Vite 8" /></a>
    <a href="https://supabase.com/"><img src="https://img.shields.io/badge/Supabase-Postgres_%26_Realtime-3ECF8E?style=for-the-badge&logo=supabase&logoColor=white" alt="Supabase" /></a>
    <a href="https://leafletjs.com/"><img src="https://img.shields.io/badge/Leaflet-OpenStreetMap-199900?style=for-the-badge&logo=leaflet&logoColor=white" alt="Leaflet" /></a>
    <a href="https://vercel.com/"><img src="https://img.shields.io/badge/Vercel-Configured-000000?style=for-the-badge&logo=vercel&logoColor=white" alt="Vercel" /></a>
  </p>
</div>

---

## Problem & Solution

Urban food generators—restaurants, hotels, caterers, and bakeries—frequently discard safe surplus food due to short shelf-life windows and coordination friction, while nearby NGOs and shelters struggle to source timely meals.

**Aahara Setu** ("Food Bridge") solves this with a three-tier portal (**Donor**, **Receiver / NGO**, and **Admin**) backed by Supabase PostgreSQL and Realtime subscriptions. Donors publish time-sensitive surplus listings with safety checklists and pickup coordinates, receivers discover, pair, and claim nearby meals, and admins audit utilization proof photos to keep the network accountable.

---

## Key Features

- **Role-Isolated Portals**: Separate routes and workflows for **Donors** (`/`, `/dashboard`, `/upload`), **Receivers** (`/receiver`, `/receiver/explore`, `/receiver/claim/:id`), and **Admins** (`/admin`) enforced in `App.tsx`.
- **Surplus Listing & Safety Checklist**: Donors log food items, quantity, category, dietary info, urgency level, and a 6-point safety assurance checklist (`Upload.tsx`), with browser geolocation + OpenStreetMap Nominatim reverse geocoding and live Supabase inserts (plus `localStorage` fallback).
- **Live Discovery & Claiming**: Receivers browse available, non-expired donations sorted by urgency and expiry (`Explore.tsx`), claim quantities, and coordinate pickup with interactive **Leaflet** + OpenStreetMap maps (`ClaimView.tsx`).
- **Aahara AI Meal Pairing (`AaharaAI.ts`)**: Deterministic keyword and meal-pair matching engine that pairs direct items and complementary dishes (e.g., *Rice ↔ Sambar/Dal*, *Chapati ↔ Sabji*, *Idli ↔ Chutney*).
- **Proof-of-Utilization & Admin Audit**: Receivers upload 3 proof photos (stored as Base64 in `claims.proof_images` with `localStorage` fallback) for admin approval or decline (`AdminDashboard.tsx`).
- **Realtime Alerts & Notifications**: Live Supabase `postgres_changes` subscriptions push toast alerts when new donations are inserted (`App.tsx`) and sync dashboard/admin state. *(Note: Dedicated notification feeds in `Notifications.tsx` and initial demo toasts use simulated/mock data; Disaster Relief and Traceability pages merge live Supabase rows with mock fallback records.)*
- **Multilingual Donor UI**: Client-side translation support via `LanguageContext.tsx`.
- **Demo / Port-Based Auth**: `AuthContext.tsx` and `Auth.tsx` provide local session login (`localStorage`) with a demo password (`12345678`) and automatic role assignment on dedicated dev ports (`3031`–`3033`) rather than live Supabase Auth.

---

## System Architecture

```mermaid
flowchart LR
    U["User (Donor / Receiver / Admin)"] --> Auth["Auth & Role Gate (App.tsx)"]
    Auth -->|Donor| Upload["Upload Listing & Safety Check"]
    Auth -->|Receiver| Explore["Explore & Claim Food"]
    Auth -->|Admin| Admin["Verify Proof & Emergencies"]

    Upload -->|Insert| DB[("Supabase Postgres & Realtime")]
    DB -->|Live Changes| Explore
    Explore -->|Match| AI["AaharaAI Meal Pairing"]
    Explore -->|Pickup Map| Map["Leaflet + OpenStreetMap"]
    Explore -->|Submit 3 Proof Photos| DB
    DB -->|Pending Proofs| Admin
```

---

## Project Structure

```text
├── public/
│   └── donor/              # Static assets (logo.png)
├── src/
│   ├── admin/              # Admin verification & emergency oversight console
│   ├── components/ui/      # Shared UI primitives (Button, Card)
│   ├── context/            # AuthContext (local/port-based) & ToastContext
│   ├── donor/              # Donor pages, layout, UI components & LanguageContext
│   ├── lib/                # Supabase client initialization (supabase.ts)
│   ├── pages/Auth/         # Login & signup UI
│   ├── receiver/           # Receiver portal, AaharaAI.ts, Explore & ClaimView
│   ├── App.tsx             # Role-isolated routing & Realtime listeners
│   └── main.tsx            # Application entry point
├── docs/
│   ├── ARCHITECTURE.md     # Architecture notes & flow diagrams
│   ├── supabase.md         # Full Supabase SQL schema manifest
│   └── supabase1.md        # Schema initialization & seed data
├── vercel.json             # Vercel SPA rewrite configuration
├── .env.example            # Required Vite environment variable keys
└── package.json            # Dependencies and npm scripts
```

---

## Getting Started (Local Setup)

### Prerequisites

- **Node.js** `>= 18` and **npm** `>= 9`
- A **Supabase** project initialized with the schema in [`docs/supabase.md`](./docs/supabase.md) or [`docs/supabase1.md`](./docs/supabase1.md)

### 1. Clone & Install

```bash
git clone https://github.com/rishithsgowda13/Aahara-Setu.git
cd Aahara-Setu
npm install
```

### 2. Configure Environment Variables

Copy `.env.example` to `.env` and fill in your Supabase project credentials (never commit `.env`):

```bash
cp .env.example .env
```

```env
VITE_SUPABASE_URL=your_supabase_url_here
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key_here
```

### 3. Run the App

Start the unified app on port `3030`:

```bash
npm run dev
```

Or launch role-specific portals on dedicated ports:

| Script | Port | Behavior |
| :--- | :--- | :--- |
| `npm run dev` | `3030` | Unified app (login via `/login`) |
| `npm run dev:donor` | `3031` | Auto-signs in as Donor |
| `npm run dev:receiver` | `3032` | Auto-signs in as Receiver |
| `npm run dev:admin` | `3033` | Auto-signs in as Admin |
| `npm run dev:all` | `3031–3033` | Runs all three portals concurrently |

### 4. Build & Lint

```bash
npm run build   # Type-check (tsc -b) and build production bundle
npm run lint    # Run ESLint across the project
npm run preview # Preview the production build locally
```

---

## Screenshots & Demo

<!-- TODO: Add screenshots or 5-second demo GIF in ./assets/ -->

---

## Documentation & License

- [System Architecture](./docs/ARCHITECTURE.md)
- [Supabase SQL Master Manifest](./docs/supabase.md)
- [Production Seed & Schema](./docs/supabase1.md)
- [MIT License](./LICENSE)
