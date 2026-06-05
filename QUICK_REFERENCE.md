# 🚀 AAHARA SETU - QUICK REFERENCE GUIDE

## ELEVATOR PITCH
**Aahara Setu** is a real-time food redistribution network that connects surplus food donors (hotels, restaurants) with receivers (NGOs, shelters) using AI-powered matching and urgency scoring to eliminate urban food waste.

---

## 🎯 PROJECT AT A GLANCE

| Aspect | Details |
|--------|---------|
| **Type** | Hackathon Project (Full Stack Web App) |
| **Status** | Active Development |
| **GitHub** | https://github.com/rishithsgowda13/Empty.git |
| **Language** | TypeScript + React 19 |
| **DB** | Supabase (PostgreSQL + PostGIS) |
| **Deploy** | Vite (dev: http://localhost:3030) |

---

## 👥 THREE CORE ROLES

```
DONOR (👔)              RECEIVER (🎯)           ADMIN (👑)
├─ Upload food          ├─ Browse food          ├─ Verify claims
├─ Track donations      ├─ Claim items          ├─ Manage scores
├─ View analytics       ├─ Upload proof         └─ View analytics
└─ Get tax docs         └─ Track received
```

---

## 📁 FOLDER QUICK MAP

```
src/
├── App.tsx                    ← MAIN ROUTER (Role-based gatekeeper)
├── context/
│   ├── AuthContext.tsx        ← Login state
│   └── ToastContext.tsx       ← Notifications
├── lib/
│   └── supabase.ts            ← DB connection
├── components/                ← Shared UI components
├── donor/                     ← 👔 Donor pages & logic
│   ├── pages/Upload/          ← Food upload form
│   ├── pages/Dashboard/       ← Donor analytics
│   └── lib/
├── receiver/                  ← 🎯 Receiver pages & logic
│   ├── pages/Receiver/        ← Main claim interface
│   ├── pages/Explore/         ← Browse listings
│   └── lib/AaharaAI.ts        ← ⭐ AI MATCHING ENGINE
└── admin/                     ← 👑 Admin pages
    └── pages/AdminDashboard/  ← Verification hub
```

---

## 🧠 AI MATCHING ENGINE (AaharaAI.ts)

### What It Does
Finds complementary meals (e.g., Rice + Sambar, Chapati + Sabji)

### Meal Pair Dictionary
```javascript
MEAL_PAIRS = {
  'Rice': ['Sambar', 'Rasam', 'Curd', 'Dal', 'Veg Curry'],
  'Chapati': ['Sabji', 'Gravy', 'Paneer', 'Curry', 'Daal'],
  'Bread': ['Butter', 'Jam', 'Omelette', 'Milk'],
  'Pasta': ['Garlic Bread', 'Red Sauce', 'White Sauce'],
  // ... 13 items total
}
```

### Match Types
| Type | Score | Example |
|------|-------|---------|
| Direct | 100 | Same item exists |
| Complement | 85 | Has Core, find Complement |
| Core | 90 | Has Complement, find Core |

### Usage
```typescript
import { findMatch, MEAL_PAIRS } from '@receiver/lib/AaharaAI';

const result = findMatch('Rice', [
  { name: 'Sambar', id: '1' },
  { name: 'Bread', id: '2' }
]);
// Returns: { type: 'complement', score: 85, matchedWith: 'Rice' }
```

**Extensible to:** Gemini AI / LLM integration (no frontend changes needed)

---

## 📊 DATABASE TABLES

```
profiles
├─ id (UUID)
├─ email, full_name, role
├─ fssai_id (for Donors)
├─ coords (geography)
├─ trust_score (0-100)
└─ kindness_score

food_listings
├─ id (UUID)
├─ donor_id → profiles
├─ food_name, category, quantity
├─ priority, expiry_time
├─ urgency_score (0-100)
├─ coords (geography)
└─ status ('available'|'claimed'|'expired')

claims
├─ id (UUID)
├─ listing_id → food_listings
├─ receiver_id → profiles
├─ status ('pending'|'in_transit'|'proof_required'|'completed')
└─ eta

proof_uploads
├─ id (UUID)
├─ claim_id → claims
├─ image_url
└─ admin_verified (boolean)

impact_tracking
├─ id (UUID)
├─ receiver_id → profiles
├─ kg_food_rescued
├─ co2_prevented
└─ kindness_points
```

---

## 🔐 AUTH FLOW

```
Login Page
  ↓
[Mock] Receiver / Donor  OR  [Real] Supabase Auth
  ↓
localStorage: as_user, as_role
  ↓
AuthContext updates
  ↓
App.tsx routes to role dashboard
```

---

## 🚨 CRITICAL BUSINESS LOGIC

### 1. Verification Loop (Anti-Fraud)
```
Receiver claims food
  ↓
Status: 'pending' → 'in_transit' → 'proof_required'
  ↓
MUST upload 3+ photos
  ↓
If 2 claims UNVERIFIED → ACCOUNT LOCKED
  ↓
Admin reviews & approves
  ↓
Status: 'completed' → Trust +5 points
```

### 2. Role Isolation (Strict)
```
Donor can access: /upload, /dashboard, /profile, /disasters
Receiver can access: /explore, /receiver, /claim-view, /notifications
Admin can access: /admin
CROSS-ROLE ACCESS = AUTO-REDIRECT TO LOGIN
```

### 3. Trust Scoring
```
New User: 50 points (neutral)
Unverified claim: -10
Verified claim: +5
Admin override: ±custom
```

---

## 📝 MAIN COMPONENTS

### Donor Flow
| Component | File | Purpose |
|-----------|------|---------|
| Upload | `src/donor/pages/Upload/Upload.tsx` | Food submission form |
| Dashboard | `src/donor/pages/Dashboard/Dashboard.tsx` | Donation analytics |
| Disasters | `src/donor/pages/Disasters/Disasters.tsx` | Emergency donations |
| Traceability | `src/donor/pages/Traceability/Traceability.tsx` | Track food journey |

### Receiver Flow
| Component | File | Purpose |
|-----------|------|---------|
| Explore | `src/receiver/pages/Explore.tsx` | Browse listings |
| Receiver | `src/receiver/pages/Receiver/Receiver.tsx` | Claim management |
| ClaimView | `src/receiver/pages/ClaimView.tsx` | Claim details |
| Disasters | `src/receiver/pages/Disasters/Disasters.tsx` | Emergency requests |

### Admin Flow
| Component | File | Purpose |
|-----------|------|---------|
| AdminDashboard | `src/admin/pages/AdminDashboard.tsx` | Verification & analytics |

---

## 🛠 COMMON TASKS

### Add a New Route
```typescript
// In App.tsx
<Route path="/new-page" element={<NewPage />} />
```

### Add a New Meal Pair
```typescript
// In src/receiver/lib/AaharaAI.ts
export const MEAL_PAIRS: Record<string, string[]> = {
  'NewFood': ['Complement1', 'Complement2'],
  // ...
};
```

### Create Toast Notification
```typescript
import { useToast } from '@context/ToastContext';

const MyComponent = () => {
  const { addToast } = useToast();
  
  const handleClick = () => {
    addToast('Success', 'Food claimed!', 'success');
  };
};
```

### Query Supabase
```typescript
import { supabase } from '@lib/supabase';

// Read
const { data, error } = await supabase
  .from('food_listings')
  .select('*')
  .eq('status', 'available');

// Create
const { data, error } = await supabase
  .from('claims')
  .insert({ listing_id, receiver_id, status: 'pending' });

// Update
const { data, error } = await supabase
  .from('claims')
  .update({ status: 'completed' })
  .eq('id', claimId);
```

---

## 🔴 CRITICAL FILES TO KNOW

| File | Why It's Important |
|------|-------------------|
| `src/App.tsx` | **ROUTER** - Everything starts here |
| `src/receiver/lib/AaharaAI.ts` | **AI LOGIC** - Core matching algorithm |
| `src/context/AuthContext.tsx` | **AUTH** - User login/role state |
| `supabase.md` | **DB SCHEMA** - All tables & SQL |
| `ARCHITECTURE.md` | **SYSTEM DESIGN** - High-level flows |

---

## 📦 DEPENDENCIES TO KNOW

| Lib | Purpose |
|-----|---------|
| `react-router-dom` | Page navigation |
| `@supabase/supabase-js` | Database & auth |
| `lucide-react` | Icons |
| `react-intersection-observer` | Lazy loading |
| `typescript` | Type checking |

---

## 🚀 DEVELOPMENT WORKFLOW

### Start Dev Server
```bash
npm install
npm run dev
# http://localhost:3030
```

### Build for Production
```bash
npm run build
npm run preview
```

### Lint Code
```bash
npm run lint
```

### Test a Role
**Donor Mock:** Login with "donor" role  
**Receiver Mock:** Login with "receiver" role  
**Real:** Use Supabase email auth

---

## ⚠️ GOTCHAS TO REMEMBER

1. **Supabase URL/Key Missing**: App won't crash but will show errors. Set `.env.local` first.
2. **Role Isolation**: Never hardcode role paths. Always use AuthContext.
3. **Photo Upload**: Currently stores URLs, not files. Needs Supabase Storage setup.
4. **Mock vs Real**: Some components use mock data. Replace with Supabase queries.
5. **Real-time Updates**: Use Supabase subscriptions, not polling.
6. **Verification is Mandatory**: Don't bypass the 2-claim-unverified lock.

---

## 🎯 NEXT DEVELOPER CHECKLIST

- [ ] Set up Supabase project
- [ ] Replace mock data with real Supabase queries
- [ ] Implement image upload to Supabase Storage
- [ ] Complete Admin verification dashboard
- [ ] Set up real-time subscriptions
- [ ] Test all three roles (Donor, Receiver, Admin)
- [ ] Deploy to staging
- [ ] Verify urgency scoring algorithm
- [ ] Plan LLM integration for AI engine

---

## 📚 DOCUMENTATION FILES

| File | Contains |
|------|----------|
| `README.md` | Project overview & getting started |
| `ARCHITECTURE.md` | System design & role flows |
| `supabase.md` | Complete database schema & SQL |
| `PROJECT_COMPREHENSIVE_REPORT.md` | **← THIS DETAILED GUIDE** |
| `package.json` | Dependencies & scripts |
| `vite.config.ts` | Build configuration |

---

**Happy coding! 🚀 Aahara Setu is saving the world, one meal at a time.** 💚
