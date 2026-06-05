# 📂 AAHARA SETU - COMPLETE PROJECT STRUCTURE

## DETAILED FILE TREE WITH DESCRIPTIONS

```
Aahara-setu-main/
│
├── 📄 ARCHITECTURE.md
│   └─ High-level system design, role flows, AI matching engine overview
│
├── 📄 README.md
│   └─ Project overview, mission, tech stack, getting started guide
│
├── 📄 supabase.md
│   └─ Complete SQL schema for all tables, extensions, triggers
│
├── 📄 supabase1.md
│   └─ Additional Supabase configuration (possibly outdated, verify)
│
├── 📄 PROJECT_COMPREHENSIVE_REPORT.md
│   └─ [GENERATED] In-depth AI-ready documentation
│
├── 📄 QUICK_REFERENCE.md
│   └─ [GENERATED] Quick lookup guide for developers
│
├── 🔧 Configuration Files
│   ├── package.json
│   │   └─ Project metadata, all npm dependencies, scripts
│   │      - Scripts: dev, build, lint, preview
│   │      - Key deps: React 19, React Router, Supabase, TypeScript, Vite
│   │
│   ├── tsconfig.json
│   │   └─ TypeScript configuration references
│   │      - References: tsconfig.app.json, tsconfig.node.json
│   │
│   ├── tsconfig.app.json
│   │   └─ App-specific TypeScript config
│   │
│   ├── tsconfig.node.json
│   │   └─ Node-specific TypeScript config
│   │
│   ├── vite.config.ts
│   │   └─ Vite build configuration
│   │      - Dev server: port 3030 (or auto if busy)
│   │      - React plugin enabled
│   │
│   ├── eslint.config.js
│   │   └─ ESLint rules for code quality
│   │      - TypeScript support
│   │      - React hooks linting
│   │
│   ├── index.html
│   │   └─ Entry HTML file
│   │      - Root element: <div id="root"></div>
│   │      - Loads: src/main.tsx
│   │
│   └── .env.local (NOT TRACKED)
│       └─ Environment variables (must create manually)
│          - VITE_SUPABASE_URL
│          - VITE_SUPABASE_ANON_KEY
│
├── 📁 public/
│   ├── logo.png
│   │   └─ Aahara Setu logo
│   │
│   ├── certificates/
│   │   └─ FSSAI certificates for business donors
│   │
│   └── donor/
│       └─ Donor-specific assets
│
├── 📁 src/
│   │
│   ├── 📄 main.tsx
│   │   └─ React DOM entry point
│   │      ```typescript
│   │      ReactDOM.createRoot(document.getElementById('root')!)
│   │        .render(<App />)
│   │      ```
│   │
│   ├── 📄 App.tsx
│   │   └─ ⭐ MAIN APPLICATION ROUTER
│   │      - Role-based gatekeeper
│   │      - Listens to localStorage changes
│   │      - Routes users to role-specific dashboards
│   │      - Enforces role isolation
│   │      - Paths:
│   │        * Donor: /upload, /dashboard, /profile, /disasters, /traceability
│   │        * Receiver: /explore, /receiver, /claim-view, /notifications
│   │        * Admin: /admin
│   │        * Public: /login, /auth
│   │
│   ├── 📁 context/
│   │   ├── AuthContext.tsx
│   │   │   └─ Global authentication state management
│   │   │      - Exports: useAuth(), AuthProvider
│   │   │      - Manages: user, role, isAuthenticated
│   │   │      - Methods: login(email, role), logout()
│   │   │      - Persists to localStorage: as_user, as_role
│   │   │      - Roles: 'donor' | 'receiver' | 'admin'
│   │   │
│   │   └── ToastContext.tsx
│   │       └─ Global notification/toast system
│   │          - Exports: useToast(), ToastProvider
│   │          - Method: addToast(title, message, type)
│   │          - Toast types: 'success' | 'error' | 'warning' | 'info'
│   │
│   ├── 📁 lib/
│   │   └── supabase.ts
│   │       └─ Supabase client initialization
│   │          - Reads from env: VITE_SUPABASE_URL, VITE_SUPABASE_ANON_KEY
│   │          - Exports: supabase client instance
│   │          - Falls back to placeholder if env missing (dev-friendly)
│   │
│   ├── 📁 components/ (Shared UI Components)
│   │   ├── layout/
│   │   │   ├── Navbar.tsx & Navbar.css
│   │   │   │   └─ Top navigation bar
│   │   │   │      - Role-aware menu items
│   │   │   │      - Logout button
│   │   │   │
│   │   │   └── Footer.tsx & Footer.css
│   │   │       └─ Footer component
│   │   │
│   │   └── ui/ (Reusable UI Components)
│   │       ├── Button/
│   │       │   ├── Button.tsx
│   │       │   │   └─ Reusable button component
│   │       │   │      Props: onClick, children, variant, disabled, etc.
│   │       │   │
│   │       │   └── Button.css
│   │       │       └─ Button styling (primary, secondary, danger)
│   │       │
│   │       ├── Card/
│   │       │   ├── Card.tsx
│   │       │   │   └─ Reusable card component (container)
│   │       │   │
│   │       │   └── Card.css
│   │       │       └─ Card styling (shadow, padding, border-radius)
│   │       │
│   │       ├── Input/
│   │       │   ├── Input.tsx
│   │       │   │   └─ Reusable input field
│   │       │   │      Props: type, value, onChange, placeholder, etc.
│   │       │   │
│   │       │   └── Input.css
│   │       │
│   │       ├── Select/
│   │       │   ├── Select.tsx
│   │       │   │   └─ Dropdown select component
│   │       │   │
│   │       │   └── Select.css
│   │       │
│   │       ├── Toast/
│   │       │   ├── Toast.tsx
│   │       │   │   └─ Toast notification display
│   │       │   │
│   │       │   └── Toast.css
│   │       │
│   │       ├── LeafletMap/
│   │       │   └── LeafletMap.tsx
│   │       │       └─ Live map integration (OpenStreetMap)
│   │       │          - Shows food locations
│   │       │          - Guides to pickup points
│   │       │          - Status: Partially implemented
│   │       │
│   │       ├── Loader.tsx
│   │       │   └─ Loading spinner component
│   │       │
│   │       └── Loader.css
│   │           └─ Loader animation styles
│   │
│   ├── 📁 pages/ (Public/Cross-role Pages)
│   │   ├── Auth/
│   │   │   ├── Auth.tsx
│   │   │   │   └─ Login/Signup page
│   │   │   │      - Mock login paths (Donor/Receiver)
│   │   │   │      - Real Supabase auth
│   │   │   │
│   │   │   └── Auth.css
│   │   │       └─ Auth page styling
│   │   │
│   │   ├── Dashboard/
│   │   │   ├── Dashboard.tsx
│   │   │   │   └─ Cross-role dashboard (context-aware)
│   │   │   │
│   │   │   └── Dashboard.css
│   │   │
│   │   ├── Landing/
│   │   │   ├── Landing.tsx
│   │   │   │   └─ Public landing page
│   │   │   │      - Project overview
│   │   │   │      - CTA buttons
│   │   │   │
│   │   │   └── Landing.css
│   │   │
│   │   └── Explore/
│   │       └── Explore.tsx
│   │           └─ Public food listings explorer
│   │
│   ├── 📁 donor/ (👔 DONOR ROLE FLOWS)
│   │   │   └─ Everything related to donor functionality
│   │   │      User type: Hotels, Restaurants, Businesses
│   │   │      Capabilities: Upload, Track, Analytics
│   │   │
│   │   ├── components/
│   │   │   ├── layout/
│   │   │   │   ├── Navbar.tsx & Navbar.css
│   │   │   │   │   └─ Donor-specific navigation
│   │   │   │   │
│   │   │   │   ├── Footer.tsx & Footer.css
│   │   │   │   │
│   │   │   │   └── ScrollToTop.tsx
│   │   │   │       └─ Auto-scroll utility
│   │   │   │
│   │   │   └── ui/
│   │   │       ├── Button/, Card/, Input/, Select/, Toast/
│   │   │       │   └─ Donor-specific styled versions of shared components
│   │   │       │
│   │   │       └── LeafletMap/
│   │   │           └─ Donor-specific map component
│   │   │              - Shows available receivers in radius
│   │   │              - Visualization of food coverage
│   │   │
│   │   ├── context/
│   │   │   └── LanguageContext.tsx
│   │   │       └─ Multi-language support for donor UI
│   │   │          - Exports: useTranslation()
│   │   │          - Supported languages: English, Hindi, Tamil, Kannada
│   │   │          - Status: Infrastructure ready, translations partial
│   │   │
│   │   ├── pages/
│   │   │   ├── Landing/
│   │   │   │   ├── Landing.tsx
│   │   │   │   │   └─ Donor landing/onboarding
│   │   │   │   │      - Features overview
│   │   │   │   │      - "Get Started" flow
│   │   │   │   │
│   │   │   │   └── Landing.css
│   │   │   │
│   │   │   ├── Upload/
│   │   │   │   ├── Upload.tsx
│   │   │   │   │   └─ 🌟 CORE DONOR FEATURE
│   │   │   │   │      - Food upload form
│   │   │   │   │      - Form fields:
│   │   │   │   │        * Food name
│   │   │   │   │        * Category (Main Course, Bakery, etc.)
│   │   │   │   │        * Quantity (portions/kg)
│   │   │   │   │        * Dietary info (Vegan, Gluten-free, etc.)
│   │   │   │   │        * Priority level (Very High → Low)
│   │   │   │   │        * Expiry time
│   │   │   │   │        * Location (GPS auto-fetch)
│   │   │   │   │      - Safety checklist: 5 items to verify
│   │   │   │   │      - FSSAI ID validation (for businesses)
│   │   │   │   │      - Sends to Supabase: food_listings table
│   │   │   │   │      - Triggers: AI matching, notifications
│   │   │   │   │
│   │   │   │   └── Upload.css
│   │   │   │
│   │   │   ├── Dashboard/
│   │   │   │   ├── Dashboard.tsx
│   │   │   │   │   └─ Donor analytics & tracking
│   │   │   │   │      - Total food contributed
│   │   │   │   │      - CO₂ impact metrics
│   │   │   │   │      - Claimed vs Expired breakdown
│   │   │   │   │      - Donation ledger (for tax)
│   │   │   │   │      - ESG score tracking
│   │   │   │   │
│   │   │   │   └── Dashboard.css
│   │   │   │
│   │   │   ├── Notifications/
│   │   │   │   ├── Notifications.tsx
│   │   │   │   │   └─ Donor notification feed
│   │   │   │   │      - When receivers claim
│   │   │   │   │      - Verification updates
│   │   │   │   │      - System alerts
│   │   │   │   │
│   │   │   │   └── Notifications.css
│   │   │   │
│   │   │   ├── Profile/
│   │   │   │   ├── Profile.tsx
│   │   │   │   │   └─ Donor profile/account settings
│   │   │   │   │
│   │   │   │   └── Profile.css
│   │   │   │
│   │   │   ├── Disasters/
│   │   │   │   ├── Disasters.tsx
│   │   │   │   │   └─ Emergency/disaster food requests
│   │   │   │   │      - High-priority listings
│   │   │   │   │      - Broadcast to all receivers
│   │   │   │   │      - Status: Partially implemented
│   │   │   │   │
│   │   │   │   └── Disasters.css
│   │   │   │
│   │   │   ├── KindnessHub/
│   │   │   │   ├── KindnessHub.tsx
│   │   │   │   │   └─ Gamification & community features
│   │   │   │   │
│   │   │   │   └── KindnessHub.css
│   │   │   │
│   │   │   ├── Feedback/
│   │   │   │   ├── Feedback.tsx
│   │   │   │   │   └─ User feedback form
│   │   │   │   │
│   │   │   │   └── Feedback.css
│   │   │   │
│   │   │   └── Traceability/
│   │   │       ├── Traceability.tsx
│   │   │       │   └─ Track where food donations go
│   │   │       │      - Receiver name/location
│   │   │       │      - Delivery status
│   │   │       │      - Impact metrics
│   │   │       │
│   │   │       └── Traceability.css
│   │   │
│   │   ├── lib/
│   │   │   └─ Donor-specific utilities (if any)
│   │   │
│   │   └── styles/
│   │       ├── App.css
│   │       │   └─ Global donor UI styles
│   │       │      - Glassmorphism tokens
│   │       │      - Color schemes
│   │       │      - Responsive breakpoints
│   │       │
│   │       └── index.css
│   │           └─ Base styles (fonts, resets)
│   │
│   ├── 📁 receiver/ (🎯 RECEIVER ROLE FLOWS)
│   │   │   └─ Everything related to receiver functionality
│   │   │      User type: NGOs, Shelters, Volunteers
│   │   │      Capabilities: Browse, Claim, Verify
│   │   │
│   │   ├── components/
│   │   │   ├── layout/
│   │   │   │   ├── Navbar.tsx & Navbar.css
│   │   │   │   ├── Footer.tsx & Footer.css
│   │   │   │   └── ScrollToTop.tsx
│   │   │   │
│   │   │   └── ui/
│   │   │       ├── Button/, Card/, Input/, Select/, Toast/
│   │   │       │   └─ Receiver-specific styled versions
│   │   │       │
│   │   │       └── LeafletMap/
│   │   │           └─ Receiver-specific map
│   │   │              - Shows food pickup locations
│   │   │              - Distance calculations
│   │   │
│   │   ├── context/
│   │   │   └─ Receiver-specific contexts (if any)
│   │   │
│   │   ├── pages/
│   │   │   ├── Explore.tsx
│   │   │   │   └─ 🌟 RECEIVER LISTING BROWSER
│   │   │   │      - Browse all available food
│   │   │   │      - Filter by: category, distance, dietary needs
│   │   │   │      - Sort by: urgency score, expiry time
│   │   │   │      - Map view + List view
│   │   │   │      - Quick claim button
│   │   │   │
│   │   │   ├── Receiver/
│   │   │   │   ├── Receiver.tsx
│   │   │   │   │   └─ 🌟 CORE RECEIVER INTERFACE
│   │   │   │   │      - Main claims management dashboard
│   │   │   │   │      - Three tabs:
│   │   │   │   │        * Active: Current claims (in_transit, pending)
│   │   │   │   │        * History: Past claims (completed, expired)
│   │   │   │   │        * AI Match: AI-suggested meals
│   │   │   │   │      - Proof upload interface
│   │   │   │   │        * File picker (up to 3 images)
│   │   │   │   │        * Image preview grid
│   │   │   │   │        * Submit to admin review
│   │   │   │   │      - Claim statuses displayed with icons
│   │   │   │   │      - Real-time Supabase subscriptions
│   │   │   │   │      - Calls AaharaAI.ts for match suggestions
│   │   │   │   │      - Status: Partially complete (mock data → real data)
│   │   │   │   │
│   │   │   │   └── Receiver.css
│   │   │   │       └─ Receiver interface styling
│   │   │   │
│   │   │   ├── ClaimView.tsx
│   │   │   │   └─ Detailed view of a single claim
│   │   │   │      - Donor info & location
│   │   │   │      - ETA & distance
│   │   │   │      - Status timeline
│   │   │   │      - Actions (pickup, upload proof, cancel)
│   │   │   │
│   │   │   ├── Notifications.tsx
│   │   │   │   └─ Receiver notification feed
│   │   │   │      - AI match alerts
│   │   │   │      - Claim status updates
│   │   │   │      - Emergency broadcasts
│   │   │   │
│   │   │   ├── Disasters/
│   │   │   │   ├── Disasters.tsx
│   │   │   │   │   └─ Emergency/disaster food listings
│   │   │   │   │      - High-priority broadcasts
│   │   │   │   │      - Quick claim interface
│   │   │   │   │
│   │   │   │   └── Disasters.css
│   │   │   │
│   │   │   └── Traceability/
│   │   │       ├── Traceability.tsx
│   │   │       │   └─ Track received food items
│   │   │       │      - Where it came from
│   │   │       │      - Donor info
│   │   │       │      - Impact contribution
│   │   │       │
│   │   │       └── Traceability.css
│   │   │
│   │   ├── lib/
│   │   │   └── AaharaAI.ts
│   │   │       └─ ⭐⭐⭐ AI MATCHING ENGINE ⭐⭐⭐
│   │   │          - MEAL_PAIRS: Dictionary of complementary meals
│   │   │            Rice → [Sambar, Rasam, Dal, ...]
│   │   │            Chapati → [Sabji, Gravy, ...]
│   │   │            13 core food items with complements
│   │   │          - findMatch() function:
│   │   │            * Takes: item name + available items list
│   │   │            * Returns: Match result (type, score, itemName, matchedWith)
│   │   │          - Match types:
│   │   │            * Direct (100): Exact match
│   │   │            * Complement (85): Has core, finds complement
│   │   │            * Core (90): Has complement, finds core
│   │   │          - Used in: Receiver.tsx for AI suggestions
│   │   │          - Extensible: Can be replaced with Gemini API / LLM
│   │   │          - Status: Deterministic, ready for AI upgrade
│   │   │
│   │   └── styles/
│   │       ├── Receiver.css
│   │       ├── Explore.css
│   │       └── Notifications.css
│   │
│   └── 📁 admin/ (👑 ADMIN ROLE FLOWS)
│       │   └─ Everything related to admin functionality
│       │      User type: Platform admins
│       │      Capabilities: Verify, Manage, Analytics
│       │
│       ├── pages/
│       │   └── AdminDashboard.tsx
│       │       └─ 🌟 ADMIN VERIFICATION HUB
│       │          - Pending claims queue
│       │          - Proof photo review
│       │          - Approve/Reject interface
│       │          - Trust score management
│       │          - User account locking
│       │          - Platform analytics:
│       │            * Total food redistribution
│       │            * CO₂ impact metrics
│       │            * User engagement stats
│       │          - Status: UI structure, needs real Supabase integration
│       │
│       └── styles/
│           └── Admin.css
│
└── 📁 scratch/
    ├── check_db.ts
    │   └─ Development utility for database testing
    │      (Do not use in production)
    │
    └─ Other test files (may exist)

```

---

## KEY COMPONENT INTERACTIONS

### 1. User Authentication Flow
```
Auth.tsx (Login Page)
    ↓
AuthContext.login(email, role)
    ↓
localStorage: { as_user, as_role }
    ↓
App.tsx detects change, routes user
    ↓
Donor/Receiver/Admin Dashboard
```

### 2. Food Upload Flow
```
Upload.tsx (Donor)
    ↓
Form validation
    ↓
supabase.from('food_listings').insert()
    ↓
Triggers: AaharaAI matching
    ↓
Notifications sent to matching receivers
    ↓
Dashboard reflects new item
```

### 3. Food Claim Flow
```
Explore.tsx (Receiver browses)
    ↓
Receiver.tsx (Click "Claim")
    ↓
supabase.from('claims').insert()
    ↓
Status: pending → in_transit → proof_required
    ↓
Upload 3+ proof photos
    ↓
supabase.from('proof_uploads').insert()
    ↓
AdminDashboard reviews
    ↓
If approved: Status → completed, trust_score +5
```

### 4. AI Matching Flow
```
New food uploaded
    ↓
System queries: findMatch(foodName, availableItems)
    ↓
AaharaAI.ts checks MEAL_PAIRS dictionary
    ↓
Returns: { type: 'complement', score: 85, ... }
    ↓
UI shows: "Complete Meal Match Found!" badge
    ↓
Receiver.tsx tab displays suggestions
```

---

## FILE MODIFICATION PRIORITIES

### 🔴 MUST FIX FIRST
1. Replace mock data with real Supabase queries
2. Implement image upload to Supabase Storage
3. Complete Admin verification dashboard
4. Set up real-time subscriptions

### 🟡 SHOULD FIX SOON
1. Disaster mode auto-broadcast
2. Geospatial queries (distance calculations)
3. Language context i18n setup
4. Profile onboarding flows

### 🟢 NICE TO HAVE
1. Dark mode support
2. PWA service worker
3. Advanced analytics
4. Email notifications

---

## ENVIRONMENT SETUP

Create `.env.local` in project root:
```env
VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

---

**This structure provides a complete mental model of the entire codebase for AI continuation! 🚀**
