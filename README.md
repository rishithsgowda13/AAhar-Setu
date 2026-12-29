<div align="center">
  <img src="./public/donor/logo.png" width="84" alt="Aahara Setu Logo" />
  <h1>Aahara Setu</h1>
  <p><strong>A Real-Time Circular Food Redistribution Network</strong></p>
  <p>Connecting surplus food donors with NGOs, shelters, and disaster relief coordinators through AI-assisted meal pairing, live geospatial mapping, and end-to-end traceability.</p>

  <p>
    <a href="https://react.dev/"><img src="https://img.shields.io/badge/React-19-20232A?style=for-the-badge&logo=react&logoColor=61DAFB" alt="React 19" /></a>
    <a href="https://www.typescriptlang.org/"><img src="https://img.shields.io/badge/TypeScript-6-3178C6?style=for-the-badge&logo=typescript&logoColor=white" alt="TypeScript" /></a>
    <a href="https://vite.dev/"><img src="https://img.shields.io/badge/Vite-8-646CFF?style=for-the-badge&logo=vite&logoColor=FFD62E" alt="Vite 8" /></a>
    <a href="https://supabase.com/"><img src="https://img.shields.io/badge/Supabase-Realtime_DB-3ECF8E?style=for-the-badge&logo=supabase&logoColor=white" alt="Supabase" /></a>
    <a href="https://vercel.com/"><img src="https://img.shields.io/badge/Vercel-Ready-000000?style=for-the-badge&logo=vercel&logoColor=white" alt="Vercel" /></a>
  </p>
</div>

---

## Overview

**Aahara Setu** ("Food Bridge") addresses urban food waste and hunger simultaneously by creating a structured, role-isolated bridge between high-volume food generators (restaurants, hotels, caterers, bakeries) and verified receivers (NGOs, community shelters, relief teams).

The platform combines **real-time Supabase synchronization**, **Aahara AI meal-pair matching**, **interactive Leaflet maps**, and **multi-role portals** so surplus meals move safely from kitchen to community before spoilage.

---

## Key Features

| Capability | Description |
| :--- | :--- |
| **Role-Isolated Portals** | Dedicated experiences for **Donors**, **Receivers (NGOs)**, and **Admins** with strict route-level access control. |
| **Aahara AI Meal Pairing** | Intelligent matching engine (`AaharaAI`) that pairs complementary dishes (e.g., *Rice ↔ Sambar/Dal*, *Chapati ↔ Sabji*, *Idli ↔ Chutney*) in addition to direct item matches. |
| **Real-Time Alerts** | Live PostgreSQL change subscriptions via Supabase Realtime notify receivers the moment new surplus food is listed. |
| **Interactive Mapping** | Powered by **Leaflet** and **OpenStreetMap** for pinpointing donor pickup locations and coordinating logistics. |
| **End-to-End Traceability** | Dedicated traceability views track donation lifecycle, verification status, and handover accountability. |
| **Disaster Relief Mode** | Coordinated emergency food request and response workflows for flash floods and urgent relief operations. |
| **Multilingual Donor UI** | Built-in `LanguageContext` supporting localized donor interactions. |

---

## Architecture & Portals

```mermaid
flowchart LR
    D[Donor Portal] -->|Uploads Surplus Listing| S[(Supabase Realtime DB)]
    S -->|Live Postgres Changes| R[Receiver / NGO Portal]
    S -->|Verification & Oversight| A[Admin Console]
    R -->|Aahara AI Matching| M[Direct & Complementary Pairing]
    R -->|Leaflet Map| L[Pickup & Claim Coordination]
```

| Role | Primary Routes | Purpose |
| :--- | :--- | :--- |
| **Donor** | `/`, `/dashboard`, `/upload`, `/traceability`, `/disasters`, `/notifications`, `/profile` | List surplus food, monitor claims, track impact & traceability |
| **Receiver** | `/receiver`, `/receiver/explore`, `/receiver/claim/:id`, `/receiver/notifications`, `/traceability`, `/disasters` | Discover nearby listings, run AI meal matching, claim & coordinate pickup |
| **Admin** | `/admin` | Verify participants, oversee platform activity, manage compliance |

---

## Tech Stack

- **Frontend:** React 19, TypeScript, React Router DOM v7
- **Build & Tooling:** Vite 8, ESLint 9, TypeScript-ESLint
- **Backend & Realtime:** Supabase (`@supabase/supabase-js`)
- **Maps & UI:** Leaflet (OpenStreetMap), Lucide React, Modular CSS
- **Deployment:** Vercel (configured via `vercel.json` SPA rewrites)

---

## Getting Started

### Prerequisites

- **Node.js** `>= 18`
- **npm** `>= 9`
- A **Supabase** project (see [supabase.md](./supabase.md) and [supabase1.md](./supabase1.md) for schema and seed setup)

### 1. Clone & Install

```bash
git clone https://github.com/rishithsgowda13/Aahara-Setu.git
cd Aahara-Setu
npm install
```

### 2. Configure Environment Variables

Copy `.env.example` to `.env` and add your Supabase credentials:

```bash
cp .env.example .env
```

```env
VITE_SUPABASE_URL=your_supabase_url_here
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key_here
```

### 3. Run Locally

Start the unified development server on port `3030`:

```bash
npm run dev
```

Or run role-specific portals on dedicated ports:

| Command | Port | Target Portal |
| :--- | :--- | :--- |
| `npm run dev` | `3030` | Unified App |
| `npm run dev:donor` | `3031` | Donor Portal |
| `npm run dev:receiver` | `3032` | Receiver Portal |
| `npm run dev:admin` | `3033` | Admin Console |
| `npm run dev:all` | `3031–3033` | All three portals concurrently |

---

## Scripts

| Script | Description |
| :--- | :--- |
| `npm run dev` | Start Vite dev server on port `3030` |
| `npm run build` | Type-check (`tsc -b`) and build production bundle (`vite build`) |
| `npm run lint` | Run ESLint across the codebase |
| `npm run preview` | Preview the production build locally |

---

## Project Structure

```text
├── public/                 # Static assets & logo
├── src/
│   ├── admin/              # Admin verification & oversight dashboard
│   ├── context/            # AuthContext & ToastContext
│   ├── donor/              # Donor pages, layout, UI components & LanguageContext
│   ├── lib/                # Supabase client configuration
│   ├── pages/              # Shared Auth (Login / Signup) page
│   ├── receiver/           # Receiver portal, AaharaAI engine & claim workflows
│   ├── App.tsx             # Role-isolated routing & realtime notification listeners
│   └── main.tsx            # Application entry point
├── ARCHITECTURE.md         # High-level system architecture notes
├── supabase.md             # Supabase SQL schema manifest
├── supabase1.md            # Production seed & schema initialization
├── vercel.json             # Vercel SPA rewrite configuration
└── package.json            # Dependencies and scripts
```

---

<div align="center">
  <sub>Built with care to bridge surplus food and community need.</sub>
</div>
