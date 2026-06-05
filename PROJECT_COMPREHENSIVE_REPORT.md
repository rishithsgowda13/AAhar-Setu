# 🔍 AAHARA SETU - COMPREHENSIVE PROJECT REPORT

**Project Status:** Hackathon Project (Active Development)  
**Repository:** https://github.com/rishithsgowda13/Empty.git  
**Last Updated:** May 22, 2026

---

## 📋 TABLE OF CONTENTS
1. [Project Overview](#project-overview)
2. [Mission & Goals](#mission--goals)
3. [Core Features](#core-features)
4. [Tech Stack](#tech-stack)
5. [Project Architecture](#project-architecture)
6. [Database Schema](#database-schema)
7. [Folder Structure & Components](#folder-structure--components)
8. [Key Technologies & Libraries](#key-technologies--libraries)
9. [Authentication & Authorization](#authentication--authorization)
10. [Main User Workflows](#main-user-workflows)
11. [Critical Business Logic](#critical-business-logic)
12. [Development Setup & Commands](#development-setup--commands)
13. [Important Files & Their Purposes](#important-files--their-purposes)
14. [Areas for Improvement & TODO](#areas-for-improvement--todo)

---

## PROJECT OVERVIEW

**Aahara Setu** is a **Circular Food Redistribution Network** designed to permanently eliminate urban food waste by creating a real-time connection between food donors (hotels, restaurants, businesses) and food receivers (NGOs, shelters, volunteers).

### Problem Statement
Globally, **1/3 of all food produced is wasted** while millions go hungry. Traditional food donation systems are slow, inefficient, and lack real-time urgency mapping.

### Solution
**Aahara Setu** uses:
- **AI-Powered Matching** to connect surplus food with those in need instantly
- **Dynamic Urgency Scoring** (0-100) based on expiry time, food type, distance, and demand
- **Auto-Redistribution** failsafe mechanism for unclaimed food
- **Live Radar Map** powered by Leaflet/OpenStreetMap
- **Trust-Based Verification** system to prevent abuse
- **CO₂ Impact Tracking** to show environmental benefits
- **B2B Analytics Dashboards** for business donors

---

## MISSION & GOALS

### For Businesses (Donors)
✅ Turn costly food waste into **tax write-offs**  
✅ Lower **garbage-disposal bills**  
✅ Gain **powerful marketing PR** & ESG score upgrades  
✅ Track **donation ledgers** and impact  

### For NGOs/Shelters (Receivers)
✅ Receive **high-quality, hot meals exactly when needed**  
✅ Complete nutrition matching (Core + Complementary items)  
✅ Zero waste commitment with self-pickup logistics  

### Platform-Level
✅ **Zero hunger** commitment  
✅ **Zero waste** commitment  
✅ **Gamified engagement** via kindness points  
✅ **Decentralized logistics** (receiver-based pickup)  

---

## CORE FEATURES

| Feature | Description | Implementation |
|---------|-------------|-----------------|
| 🧮 **Dynamic Urgency Scoring** | Algorithm scores each listing (0-100) based on expiry time, food type, distance, real-time demand | Deterministic engine in `AaharaAI.ts` (extensible to LLM) |
| 🔁 **Auto-Redistribution** | If prioritized NGOs don't claim within timeframe, broadcasts to backup shelters | Supabase real-time triggers |
| 🗺️ **Live Radar Map** | Instant visual integration powered by Leaflet/OpenStreetMap to guide volunteers | `LeafletMap.tsx` component |
| 🌱 **CO₂ Impact Tracking** | Converts kg of food rescued to tons of carbon emissions prevented | Profile tracking in Supabase |
| 👔 **B2B Analytics Dashboards** | Business analytics for "Donation Ledgers", tax logs, ESG scores | `AdminDashboard.tsx` |
| 🔐 **Trust-Based Verification** | 2-order limit → Account lock if unverified; requires 3+ photos proof | Receiver verification loop |
| 🍜 **AI Meal Pair Matching** | Links Core carbs (Rice, Roti) with Complementary nutrients (Sambar, Sabji) | `MEAL_PAIRS` dictionary in `AaharaAI.ts` |
| 🌐 **Multi-Language Support** | UI translated to multiple languages | `LanguageContext.tsx` |
| 📱 **Responsive Mobile UI** | Glassmorphism UI tokens, mobile-first design | Modular CSS architecture |

---

## TECH STACK

### Frontend
- **Framework:** React 19 (Latest)
- **Language:** TypeScript (~6.0.2)
- **Routing:** React Router v7.14.1
- **Build Tool:** Vite (Ultra-fast HMR)
- **Icons:** Lucide React (1.8.0)
- **Styling:** Modular CSS, Glassmorphism design tokens

### Backend & Database
- **Auth & Database:** Supabase (PostgreSQL + PostGIS)
- **Real-time Updates:** Supabase Realtime subscriptions
- **Geospatial Queries:** PostGIS extension for radius-based matching

### DevTools
- **Linting:** ESLint 9.39.4 with TypeScript support
- **Type Checking:** TypeScript compiler
- **Package Manager:** npm

### Version Management
- **Node:** Latest LTS
- **npm:** Latest

---

## PROJECT ARCHITECTURE

```
User (Unauthenticated)
    ↓
    [Login / Signup]
    ↓
┌───────────────────────────────────────┐
│ Supabase Auth (Email Verification)    │
├───────────────────────────────────────┤
│ Role Assignment: Donor/Receiver/Admin │
└───────────────────────────────────────┘
    ↓
┌─────────────┬──────────────────┬──────────────┐
│  DONOR      │    RECEIVER      │    ADMIN     │
│  TIER       │    TIER          │    TIER      │
├─────────────┼──────────────────┼──────────────┤
│ Upload Page │ Explore Page     │ Dashboard    │
│ Dashboard   │ Receiver Page    │ Analytics    │
│ Profile     │ Claim View       │ Verification │
│ Disasters   │ Notifications    │              │
│ Tracking    │ Traceability     │              │
│ Notificatio │ Disasters        │              │
└─────────────┴──────────────────┴──────────────┘
    ↓
┌─────────────────────────────────────────────┐
│ AAHARA AI MATCHING ENGINE                   │
├─────────────────────────────────────────────┤
│ • Deterministic Semantic Engine             │
│ • MEAL_PAIRS Dictionary (Core→Complement)   │
│ • Urgency Scoring (0-100)                   │
│ • Extensible to Gemini AI / LLM             │
└─────────────────────────────────────────────┘
    ↓
┌─────────────────────────────────────────────┐
│ SUPABASE DATABASE BACKEND                   │
├─────────────────────────────────────────────┤
│ Tables:                                      │
│ • profiles (Users: Donor/Receiver/Admin)    │
│ • food_listings (Active food items)         │
│ • claims (User claims on food)              │
│ • proof_uploads (Verification photos)       │
│ • notifications (Real-time alerts)          │
│ • impact_tracking (CO₂ impact)              │
└─────────────────────────────────────────────┘
```

---

## DATABASE SCHEMA

### 1. **Profiles Table** (User Identity)
```sql
CREATE TABLE profiles (
  id UUID PRIMARY KEY (References auth.users),
  full_name TEXT,
  email TEXT UNIQUE,
  role TEXT ('donor' | 'receiver' | 'admin'),
  organization_name TEXT,
  fssai_id TEXT (Required for Donors),
  phone_number TEXT,
  location_name TEXT,
  coords geography(POINT, 4326), -- For geospatial queries
  kindness_score INT DEFAULT 0,  -- Gamification
  trust_score INT DEFAULT 50,    -- AI Trust Rating (0-100)
  is_verified BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMPTZ
);
```

### 2. **Food Listings Table** (Active Food Items)
```sql
CREATE TABLE food_listings (
  id UUID PRIMARY KEY,
  donor_id UUID REFERENCES profiles(id),
  food_name TEXT,
  category TEXT, -- e.g., 'Main Course', 'Bakery'
  quantity TEXT,
  dietary_info TEXT, -- e.g., 'Vegan', 'Gluten Free'
  priority TEXT, -- 'Very High', 'High', 'Medium', 'Low'
  urgency_score INT, -- AI-calculated (0-100)
  expiry_time TIMESTAMPTZ,
  location_coords geography(POINT, 4326),
  status TEXT DEFAULT 'available', -- 'available' | 'claimed' | 'expired'
  created_at TIMESTAMPTZ
);
```

### 3. **Claims Table** (User Claims on Food)
```sql
CREATE TABLE claims (
  id UUID PRIMARY KEY,
  listing_id UUID REFERENCES food_listings(id),
  receiver_id UUID REFERENCES profiles(id),
  status TEXT, -- 'pending' | 'in_transit' | 'delivered' | 'proof_required' | 'completed'
  claimed_at TIMESTAMPTZ,
  eta TIMESTAMPTZ
);
```

### 4. **Proof Uploads Table** (Verification Photos)
```sql
CREATE TABLE proof_uploads (
  id UUID PRIMARY KEY,
  claim_id UUID REFERENCES claims(id),
  image_url TEXT,
  uploaded_at TIMESTAMPTZ,
  admin_verified BOOLEAN DEFAULT FALSE
);
```

### 5. **Impact Tracking Table** (CO₂ & Stats)
```sql
CREATE TABLE impact_tracking (
  id UUID PRIMARY KEY,
  receiver_id UUID REFERENCES profiles(id),
  kg_food_rescued INT,
  co2_prevented DECIMAL, -- Tons of CO₂
  kindness_points INT,
  created_at TIMESTAMPTZ
);
```

---

## FOLDER STRUCTURE & COMPONENTS

```
src/
├── App.tsx                          # Main router & role-based gatekeeper
├── main.tsx                         # React DOM render entry
├── context/
│   ├── AuthContext.tsx              # Authentication state (Donor/Receiver/Admin)
│   └── ToastContext.tsx             # Global toast notifications
├── lib/
│   └── supabase.ts                  # Supabase client initialization
├── components/                      # Shared UI components
│   ├── layout/
│   │   ├── Navbar.tsx & Navbar.css
│   │   └── Footer.tsx & Footer.css
│   └── ui/
│       ├── Button/ (Button.tsx, Button.css)
│       ├── Card/ (Card.tsx, Card.css)
│       ├── Input/ (Input.tsx, Input.css)
│       ├── Select/ (Select.tsx, Select.css)
│       ├── Toast/ (Toast.tsx, Toast.css)
│       ├── Loader.tsx & Loader.css
│       └── LeafletMap/ (LeafletMap.tsx) -- Live map integration
├── donor/                           # 👔 Donor Role Flows
│   ├── components/
│   │   ├── layout/ (Navbar, Footer)
│   │   └── ui/ (Same as shared, but donor-specific styling)
│   ├── context/
│   │   └── LanguageContext.tsx      # Multi-language support
│   ├── pages/
│   │   ├── Landing/ (Landing.tsx, Landing.css)
│   │   ├── Upload/ (Upload.tsx, Upload.css) -- Food upload form
│   │   ├── Dashboard/ (Dashboard.tsx, Dashboard.css) -- Donor analytics
│   │   ├── Notifications/
│   │   ├── Profile/
│   │   ├── Disasters/ (Disaster-specific food listings)
│   │   ├── KindnessHub/
│   │   ├── Feedback/
│   │   └── Traceability/ (Track where food went)
│   ├── lib/
│   └── styles/
│       ├── App.css (Global Donor UI)
│       └── index.css
├── receiver/                        # 🎯 Receiver Role Flows
│   ├── components/
│   │   ├── layout/
│   │   └── ui/
│   ├── context/
│   ├── pages/
│   │   ├── Explore.tsx -- Browse available food
│   │   ├── Receiver/ (Receiver.tsx) -- Main claim interface
│   │   ├── ClaimView.tsx -- Detailed claim status
│   │   ├── Notifications.tsx
│   │   ├── Disasters/ (Emergency food requests)
│   │   └── Traceability/ (Track received items)
│   ├── lib/
│   │   └── AaharaAI.ts -- ⭐ AI Matching Engine (MEAL_PAIRS)
│   └── styles/
│       ├── Receiver.css
│       ├── Explore.css
│       └── Notifications.css
├── admin/                           # 👑 Admin Role Flows
│   ├── pages/
│   │   └── AdminDashboard.tsx -- Verification & analytics
│   └── styles/
│       └── Admin.css
└── pages/                           # Public/Cross-role pages
    ├── Auth/ (Auth.tsx, Auth.css) -- Login/Signup
    ├── Dashboard/
    ├── Landing/
    └── Explore/
```

---

## KEY TECHNOLOGIES & LIBRARIES

| Library | Version | Purpose |
|---------|---------|---------|
| React | 19.2.4 | UI Framework |
| React Router | 7.14.1 | Routing & navigation |
| Supabase | 2.103.2 | Auth + Database + Realtime |
| TypeScript | ~6.0.2 | Type-safe development |
| Vite | 8.0.4 | Lightning-fast build & HMR |
| Lucide React | 1.8.0 | Icon library |
| ESLint | 9.39.4 | Code linting & quality |
| Intersection Observer | 10.0.3 | Lazy loading optimization |

---

## AUTHENTICATION & AUTHORIZATION

### Auth Flow
```
User Email Input
    ↓
[Mock Path 1] → Receiver (for testing)
[Mock Path 2] → Donor (for testing)
[Real Path] → Supabase Auth verification
    ↓
User Role Stored in localStorage:
  - as_user: email
  - as_role: 'donor' | 'receiver' | 'admin'
    ↓
AuthContext Updates
    ↓
App.tsx Routes User to Role-Specific Dashboard
```

### Authorization Levels
- **Donor:** Can upload food, view dashboard, track donations, access B2B analytics
- **Receiver:** Can browse food, claim items, upload proof, track received items
- **Admin:** Can verify claims, view all listings, manage user trust scores

### Trust Scoring System
```
trust_score (0-100):
- NEW users: 50 (neutral)
- Unverified claims: -10 per claim
- Verified claims: +5 per claim
- Admin can boost/reduce based on behavior
```

---

## MAIN USER WORKFLOWS

### 1️⃣ DONOR WORKFLOW
```
Step 1: Login (Donor Role)
    ↓
Step 2: Fill Food Upload Form
  - Food name & category
  - Quantity (portions/kg)
  - Dietary info (Vegan, Gluten-free, etc.)
  - Priority level (Very High → Low)
  - Expiry time
  - Safety checklist verification
    ↓
Step 3: System Calculates Urgency Score (0-100)
  - Based on: expiry time, food type, distance to receivers, current demand
    ↓
Step 4: List Goes LIVE on Platform
  - AI Matching Engine scans for complementary meals
  - Notifications sent to matching receivers
  - Live radar map shows location
    ↓
Step 5: Track Donations
  - Monitor who claimed the food
  - View donation ledger for tax purposes
  - Track CO₂ impact
    ↓
Step 6: Verify Impact
  - Receiver uploads 3+ photos of food being consumed
  - Admin reviews & approves
  - Impact metrics updated
```

### 2️⃣ RECEIVER WORKFLOW
```
Step 1: Login (Receiver Role)
    ↓
Step 2: Browse Available Food (Explore Page)
  - See live map of food listings
  - Filter by category, distance, dietary needs
  - AI suggests "Complete Meal Matches"
    ↓
Step 3: Claim Food Item
  - Click "Claim" on desired item
  - Status: pending → in_transit → delivered
  - ETA shown on map
    ↓
Step 4: Receive Food
  - Self-pickup at donor location
  - Notification with pickup instructions
    ↓
Step 5: Upload Proof (Verification Loop)
  - Take 3+ photos of food being consumed/distributed
  - Upload to app
  - Status: proof_required → proof_submitted → completed
    ↓
Step 6: Track Impact
  - View CO₂ saved
  - Earn kindness points (gamification)
  - Build reputation score
```

### 3️⃣ ADMIN WORKFLOW
```
Step 1: Login (Admin Role)
    ↓
Step 2: Review Pending Verifications
  - View uploaded proof photos
  - Approve or reject claims
    ↓
Step 3: Manage User Trust Scores
  - Adjust trust_score based on behavior
  - Lock accounts with 2+ unverified claims
    ↓
Step 4: View Analytics Dashboard
  - Total food redistribution
  - CO₂ impact metrics
  - User engagement stats
    ↓
Step 5: Disaster Management
  - Trigger emergency food requests
  - Broadcast to all donors
```

---

## CRITICAL BUSINESS LOGIC

### 1. **Urgency Score Calculation** (AaharaAI.ts)
```typescript
// Deterministic Semantic Engine
MEAL_PAIRS = {
  'Rice': ['Sambar', 'Rasam', 'Curd', 'Dal', 'Kadhi', 'Veg Curry'],
  'Chapati': ['Sabji', 'Gravy', 'Paneer', 'Curry', 'Daal'],
  'Bread': ['Butter', 'Jam', 'Omelette', 'Sandwich Spread', 'Milk'],
  // ... more pairs
}

// Match Types:
// 1. Direct Match: Exact name match (Score: 100)
// 2. Complement Match: Core item + complement (Score: 85)
// 3. Core Match: Complement item + core (Score: 90)
```

### 2. **Verification Loop** (Receiver.tsx)
```
Rule 1: If claim_status = 'proof_required'
        → Receiver MUST upload 3+ photos
        → OR account gets locked after 2nd violation

Rule 2: Admin manually reviews photos
        → Approve: Complete claim, unlock account
        → Reject: Receiver reverts to 'proof_required'

Rule 3: Once claim = 'completed'
        → Trust score +5
        → Impact metrics updated
```

### 3. **Role-Based Route Isolation** (App.tsx)
```
Donor path:  /upload, /dashboard, /profile, /disasters, /traceability
Receiver path: /explore, /receiver, /claim-view, /notifications
Admin path: /admin

Cross-role access = FORBIDDEN (Auto-redirect)
```

### 4. **Auto-Redistribution** (Future Enhancement)
```
Listing Status Timeline:
1. T+0min: Posted to Primary NGO (exclusive)
2. T+30min: If unclaimed, alert Backup NGOs
3. T+60min: If still unclaimed, broadcast to Volunteers
4. T+90min: If expired time reached, mark as 'expired'
```

---

## DEVELOPMENT SETUP & COMMANDS

### Prerequisites
```bash
Node.js (Latest LTS)
npm
Git
Supabase account (for database)
```

### Installation
```bash
# Clone the repository
git clone https://github.com/rishithsgowda13/Empty.git
cd aahara-setu

# Install dependencies
npm install

# Set up environment variables
# Create .env.local file with:
VITE_SUPABASE_URL=your_supabase_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
```

### Development Commands
```bash
# Start dev server (HMR enabled)
npm run dev
# Runs on http://localhost:3030 (default, if port conflicts: 3031+)

# Build for production
npm run build
# TypeScript check + Vite build

# Preview production build
npm run preview

# Lint code
npm lint
# ESLint with TypeScript support
```

### Environment File (.env.local)
```env
VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_ANON_KEY=eyJhbGciOi...
```

---

## IMPORTANT FILES & THEIR PURPOSES

| File | Purpose | Key Exports |
|------|---------|-------------|
| `src/App.tsx` | Main router & role-based gatekeeper | AppContent, routing logic |
| `src/context/AuthContext.tsx` | Authentication state management | useAuth(), AuthProvider |
| `src/context/ToastContext.tsx` | Global notification system | useToast(), ToastProvider |
| `src/lib/supabase.ts` | Supabase client config | supabase client instance |
| `src/receiver/lib/AaharaAI.ts` | ⭐ AI matching engine | findMatch(), MEAL_PAIRS |
| `src/donor/pages/Upload/Upload.tsx` | Food upload form | Upload component |
| `src/receiver/pages/Receiver/Receiver.tsx` | Claim management interface | Receiver component |
| `src/admin/pages/AdminDashboard.tsx` | Admin verification dashboard | Admin component |
| `src/pages/Auth/Auth.tsx` | Login/Signup page | Auth component |
| `vite.config.ts` | Vite build configuration | Dev server config |
| `tsconfig.json` | TypeScript configuration | Type checking rules |
| `eslint.config.js` | ESLint configuration | Linting rules |
| `package.json` | Project metadata & dependencies | Scripts, deps, version |
| `supabase.md` | Database schema & SQL | All table definitions |
| `ARCHITECTURE.md` | System architecture overview | Flow diagrams |

---

## AREAS FOR IMPROVEMENT & TODO

### 🔴 High Priority
- [ ] **Implement Real Supabase Integration**
  - Currently uses mock data in some areas
  - Need real-time subscription setup
  - Status: Auth mostly done, data layer needs work

- [ ] **Complete Image Upload to Supabase Storage**
  - Proof uploads use URL objects, not persisted
  - Need Supabase storage bucket setup
  - File: `src/receiver/pages/Receiver/Receiver.tsx`

- [ ] **Admin Verification Dashboard**
  - Fetch pending claims from Supabase
  - Approve/reject UI functional flow
  - File: `src/admin/pages/AdminDashboard.tsx`

### 🟡 Medium Priority
- [ ] **Enhanced Urgency Scoring Algorithm**
  - Current: Deterministic semantic matching
  - Planned: Integration with Gemini AI API
  - File: `src/receiver/lib/AaharaAI.ts`

- [ ] **Live Geospatial Matching**
  - PostGIS enabled in DB, not used in frontend
  - Calculate distance & radius-based matches
  - File: `src/donor/components/ui/LeafletMap/LeafletMap.tsx`

- [ ] **Disaster/Emergency Mode**
  - Partially implemented UI components
  - Need backend triggers & notifications
  - File: `src/donor/pages/Disasters/Disasters.tsx`

- [ ] **Analytics & Impact Dashboard**
  - CO₂ tracking calculations
  - Donor B2B analytics
  - File: `src/admin/pages/AdminDashboard.tsx`

### 🟢 Low Priority
- [ ] **Multi-language UI Completion**
  - Infrastructure in place
  - Translations partially implemented
  - File: `src/donor/context/LanguageContext.tsx`

- [ ] **Mobile App Optimization**
  - Responsive design done, PWA features pending
  - Service Worker setup

- [ ] **Dark Mode Theme**
  - CSS variables framework exists
  - Toggle functionality

---

## CURRENT DEVELOPMENT STATUS

### ✅ Completed
- React 19 + TypeScript setup with Vite
- Role-based routing (Donor/Receiver/Admin)
- UI component library (Button, Card, Input, Select, etc.)
- Supabase auth integration (email login)
- Mock data for development testing
- AI Meal Pair Matching algorithm
- Verification loop logic
- Multi-language context setup

### 🚧 In Progress
- Real Supabase data persistence
- Image upload functionality
- Admin verification workflows
- Live map integration
- Real-time notifications

### ⏸️ Not Started
- Payment/Tax write-off integration
- SMS notifications
- Push notifications
- Advanced analytics
- Disaster mode full workflow

---

## KEY INSIGHTS FOR AI CONTINUATION

1. **Role Isolation is Strict**: App.tsx enforces role-based routing. Never allow cross-role access.

2. **Supabase is Central**: All data flows through Supabase. Mock data exists for testing, but production must use real queries.

3. **Verification is Trust**: The 2-order limit → account lock mechanism is core to preventing abuse. Don't bypass this.

4. **AI Engine is Extensible**: `AaharaAI.ts` can be swapped from deterministic to LLM-based without changing frontend.

5. **Urgency > Distance**: Expiry time is MORE important than proximity when calculating priority.

6. **Photo Proof is Mandatory**: Receivers MUST upload 3+ photos. This is the anti-fraud mechanism.

7. **Real-Time is Critical**: Use Supabase realtime subscriptions, not polling, for live updates.

8. **Mobile-First Design**: All CSS is mobile-responsive. Test on small screens.

9. **Self-Pickup Model**: This is NOT a delivery app. Receivers pick up from donors. Map navigation is key.

10. **Disaster Mode is Emergency**: When triggered, broadcasts to ALL users (no priority exclusivity).

---

## NEXT STEPS FOR DEVELOPER

1. **Set up Supabase project**
   - Create tables per `supabase.md`
   - Enable PostGIS extension
   - Set up storage buckets for images

2. **Connect Supabase in code**
   - Replace mock data in components
   - Implement real-time subscriptions

3. **Test Role Workflows**
   - Donor upload → Receiver claim → Admin verify

4. **Deploy to staging**
   - Vercel or similar platform
   - Test live with real users

5. **Iterate on AI Engine**
   - Start with deterministic (current)
   - Plan LLM integration

---

## CONTACT & TEAM INFO

- **Repository Owner:** rishithsgowda13
- **Current Remote:** https://github.com/rishithsgowda13/Empty.git
- **License:** (Check repository for details)

---

**End of Report**  
*This document should serve as a complete onboarding guide for any AI or developer continuing this project.*
