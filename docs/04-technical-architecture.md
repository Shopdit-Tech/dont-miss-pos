# POS Platform — Technical Architecture

**Project:** Don't Miss This Saturday POS Platform  
**Version:** 1.0 | **Date:** March 2026  
**Role:** Tech Lead Documentation

---

## 1. Technology Stack Overview

### Frontend
| Layer | Technology | Purpose |
|---|---|---|
| Framework | **Next.js 14+** (App Router) | SSR, routing, API routes |
| Language | **TypeScript** (strict mode) | Type safety |
| UI Library | **Ant Design (antd) 5.x** | Admin/Staff UI components |
| Styling | **TailwindCSS 3.x** | Utility-first CSS, custom themes |
| Forms | **Formik + Yup** | Form handling + validation |
| State | **Zustand** | Client-side global state |
| Server State | **TanStack Query (React Query)** | Firebase data caching & sync |
| Animation | **Framer Motion** | Customer menu page transitions |
| Charts | **Recharts** | Analytics dashboards |
| Data Grid | **TanStack Table** | Admin data tables |
| Icons | **Lucide React** | Icon set |
| Utilities | **clsx**, **dayjs**, **numeral** | Class merging, dates, numbers |

### Backend (Firebase)
| Service | Purpose | Free Tier Limits |
|---|---|---|
| **Firebase Authentication** | User auth, role claims | 50k MAU free |
| **Cloud Firestore** | Main database (NoSQL) | 50k reads, 20k writes/day |
| **Cloud Functions** (Node.js) | Serverless backend logic | 2M invocations/month |
| **Cloud Storage** | Images, documents, receipts | 5GB storage, 1GB/day transfer |
| **Firebase Hosting** | Static hosting for apps | 10GB storage, 360MB/day |
| **Cloud Messaging (FCM)** | Push notifications | Unlimited |
| **Firebase Analytics** | Usage analytics | Free |

### DevOps & Tools
| Tool | Purpose |
|---|---|
| **pnpm** | Package manager (monorepo workspaces) |
| **Turborepo** | Monorepo build orchestration |
| **ESLint + Prettier** | Code quality and formatting |
| **Vitest** | Unit testing |
| **Playwright** | E2E testing |
| **GitHub Actions** | CI/CD pipeline |
| **Firebase Emulator Suite** | Local development |

---

## 2. System Architecture

### High-Level Architecture Diagram

```
┌─────────────────────────────────────────────────────────────┐
│                      CLIENTS                                 │
│                                                              │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐  ┌──────────┐   │
│  │ Customer  │  │  Staff   │  │ Kitchen  │  │  Admin   │   │
│  │ Menu App  │  │ Mobile   │  │   KDS    │  │Dashboard │   │
│  │ (PWA)     │  │ (PWA)    │  │ (PWA)    │  │ (Web)    │   │
│  └─────┬─────┘  └────┬─────┘  └────┬─────┘  └────┬─────┘   │
│        │              │              │              │         │
└────────┼──────────────┼──────────────┼──────────────┼─────────┘
         │              │              │              │
         ▼              ▼              ▼              ▼
┌─────────────────────────────────────────────────────────────┐
│                   NEXT.JS APP (MONOREPO)                     │
│                                                              │
│  ┌─────────────┐  ┌──────────────┐  ┌───────────────┐      │
│  │ /menu/*     │  │ /staff/*     │  │ /admin/*      │      │
│  │ Customer    │  │ Staff &      │  │ Back Office   │      │
│  │ Routes      │  │ KDS Routes   │  │ Routes        │      │
│  └──────┬──────┘  └──────┬───────┘  └───────┬───────┘      │
│         │                │                   │               │
│  ┌──────▼────────────────▼───────────────────▼──────┐       │
│  │              SHARED PACKAGES                       │       │
│  │  @pos/firebase  @pos/types  @pos/ui  @pos/utils   │       │
│  └──────────────────────┬────────────────────────────┘       │
└─────────────────────────┼────────────────────────────────────┘
                          │
                          ▼
┌─────────────────────────────────────────────────────────────┐
│                    FIREBASE BACKEND                           │
│                                                              │
│  ┌──────────┐  ┌───────────┐  ┌──────────┐  ┌──────────┐  │
│  │   Auth   │  │ Firestore │  │ Cloud    │  │ Storage  │  │
│  │          │  │ Database  │  │ Functions│  │          │  │
│  └──────────┘  └───────────┘  └──────────┘  └──────────┘  │
│                                                              │
│  ┌──────────┐  ┌───────────┐                                │
│  │   FCM    │  │ Analytics │                                │
│  │ Push     │  │           │                                │
│  └──────────┘  └───────────┘                                │
└─────────────────────────────────────────────────────────────┘
                          │
                          ▼
┌─────────────────────────────────────────────────────────────┐
│                EXTERNAL SERVICES                             │
│  ┌──────────┐  ┌───────────┐  ┌──────────┐  ┌──────────┐  │
│  │ Omise /  │  │ SendGrid  │  │ Thai SMS │  │ LINE     │  │
│  │ 2C2P     │  │ Email     │  │ Provider │  │ Notify   │  │
│  └──────────┘  └───────────┘  └──────────┘  └──────────┘  │
└─────────────────────────────────────────────────────────────┘
```

### Monorepo Structure

```
pos-platform/
├── apps/
│   └── web/                          # Single Next.js app with route groups
│       ├── src/
│       │   ├── app/
│       │   │   ├── (customer)/       # Customer QR menu routes
│       │   │   │   ├── menu/
│       │   │   │   │   └── [merchantId]/
│       │   │   │   │       └── [tableId]/
│       │   │   │   │           ├── page.tsx          # Menu landing
│       │   │   │   │           ├── cart/page.tsx      # Cart view
│       │   │   │   │           └── track/page.tsx     # Order tracking
│       │   │   │   └── layout.tsx    # Customer theme layout
│       │   │   │
│       │   │   ├── (staff)/          # Staff & KDS routes
│       │   │   │   ├── dashboard/page.tsx
│       │   │   │   ├── orders/page.tsx
│       │   │   │   ├── tables/page.tsx
│       │   │   │   ├── cashier/page.tsx
│       │   │   │   ├── kds/page.tsx
│       │   │   │   └── layout.tsx    # Staff theme layout
│       │   │   │
│       │   │   ├── (admin)/          # Back office routes
│       │   │   │   ├── dashboard/page.tsx
│       │   │   │   ├── menu/
│       │   │   │   │   ├── categories/page.tsx
│       │   │   │   │   ├── items/page.tsx
│       │   │   │   │   └── modifiers/page.tsx
│       │   │   │   ├── inventory/
│       │   │   │   │   ├── stock/page.tsx
│       │   │   │   │   ├── purchase-orders/page.tsx
│       │   │   │   │   ├── suppliers/page.tsx
│       │   │   │   │   └── stock-take/page.tsx
│       │   │   │   ├── accounting/
│       │   │   │   │   ├── overview/page.tsx
│       │   │   │   │   ├── transactions/page.tsx
│       │   │   │   │   ├── reports/page.tsx
│       │   │   │   │   └── tax/page.tsx
│       │   │   │   ├── operations/
│       │   │   │   │   ├── staff/page.tsx
│       │   │   │   │   ├── scheduling/page.tsx
│       │   │   │   │   ├── tables/page.tsx
│       │   │   │   │   └── reservations/page.tsx
│       │   │   │   ├── analytics/
│       │   │   │   │   ├── sales/page.tsx
│       │   │   │   │   ├── products/page.tsx
│       │   │   │   │   ├── customers/page.tsx
│       │   │   │   │   └── reports/page.tsx
│       │   │   │   ├── marketing/
│       │   │   │   │   ├── customers/page.tsx
│       │   │   │   │   ├── campaigns/page.tsx
│       │   │   │   │   ├── promotions/page.tsx
│       │   │   │   │   └── loyalty/page.tsx
│       │   │   │   ├── merchants/
│       │   │   │   │   ├── list/page.tsx
│       │   │   │   │   ├── events/page.tsx
│       │   │   │   │   └── settlements/page.tsx
│       │   │   │   ├── settings/
│       │   │   │   │   ├── general/page.tsx
│       │   │   │   │   ├── users/page.tsx
│       │   │   │   │   ├── roles/page.tsx
│       │   │   │   │   └── integrations/page.tsx
│       │   │   │   └── layout.tsx    # Admin theme layout
│       │   │   │
│       │   │   ├── api/              # Next.js API routes
│       │   │   │   ├── webhooks/
│       │   │   │   │   └── payment/route.ts
│       │   │   │   └── reports/
│       │   │   │       └── export/route.ts
│       │   │   │
│       │   │   ├── layout.tsx        # Root layout
│       │   │   └── page.tsx          # Landing / redirect
│       │   │
│       │   ├── features/             # Feature-based modules
│       │   │   ├── auth/
│       │   │   │   ├── components/
│       │   │   │   ├── hooks/
│       │   │   │   ├── services/
│       │   │   │   └── schemas/
│       │   │   ├── menu/
│       │   │   │   ├── components/
│       │   │   │   ├── hooks/
│       │   │   │   ├── services/
│       │   │   │   ├── schemas/
│       │   │   │   └── types.ts
│       │   │   ├── orders/
│       │   │   ├── inventory/
│       │   │   ├── accounting/
│       │   │   ├── operations/
│       │   │   ├── analytics/
│       │   │   ├── marketing/
│       │   │   ├── merchants/
│       │   │   └── settings/
│       │   │
│       │   ├── components/           # Shared UI components
│       │   │   ├── layouts/
│       │   │   │   ├── CustomerLayout.tsx
│       │   │   │   ├── StaffLayout.tsx
│       │   │   │   └── AdminLayout.tsx
│       │   │   ├── ui/
│       │   │   │   ├── NoteCard.tsx        # Customer note paper card
│       │   │   │   ├── PageFlip.tsx        # Page flip animation
│       │   │   │   └── DoodleIcon.tsx      # Hand-drawn icon component
│       │   │   └── common/
│       │   │       ├── LoadingSpinner.tsx
│       │   │       └── ErrorBoundary.tsx
│       │   │
│       │   ├── lib/                  # Core utilities
│       │   │   ├── firebase/
│       │   │   │   ├── config.ts     # Firebase initialization
│       │   │   │   ├── auth.ts       # Auth helpers
│       │   │   │   ├── firestore.ts  # Firestore helpers
│       │   │   │   ├── storage.ts    # Storage helpers
│       │   │   │   └── functions.ts  # Cloud Functions client
│       │   │   ├── hooks/
│       │   │   │   ├── useAuth.ts
│       │   │   │   ├── useFirestore.ts
│       │   │   │   ├── useRealtime.ts
│       │   │   │   └── useMerchant.ts
│       │   │   └── utils/
│       │   │       ├── currency.ts    # Thai Baht formatting
│       │   │       ├── date.ts        # Date helpers
│       │   │       └── validation.ts  # Common validators
│       │   │
│       │   ├── styles/
│       │   │   ├── globals.css
│       │   │   ├── customer-theme.css  # Cute note paper styles
│       │   │   └── fonts/             # Handwritten fonts
│       │   │
│       │   └── types/                # Global TypeScript types
│       │       ├── auth.ts
│       │       ├── menu.ts
│       │       ├── order.ts
│       │       ├── inventory.ts
│       │       ├── accounting.ts
│       │       └── index.ts
│       │
│       ├── public/
│       │   ├── fonts/
│       │   ├── images/
│       │   │   ├── textures/         # Paper textures
│       │   │   └── doodles/          # Hand-drawn SVG icons
│       │   └── manifest.json         # PWA manifest
│       │
│       ├── next.config.ts
│       ├── tailwind.config.ts
│       ├── tsconfig.json
│       └── package.json
│
├── functions/                        # Firebase Cloud Functions
│   ├── src/
│   │   ├── index.ts                  # Function exports
│   │   ├── triggers/
│   │   │   ├── onOrderCreated.ts     # New order processing
│   │   │   ├── onOrderUpdated.ts     # Order status changes
│   │   │   ├── onPaymentCompleted.ts # Post-payment processing
│   │   │   └── onStockChanged.ts     # Low stock alerts
│   │   ├── scheduled/
│   │   │   ├── dailyReports.ts       # Daily P&L generation
│   │   │   ├── stockAlerts.ts        # Periodic stock checks
│   │   │   └── campaignProcessor.ts  # Marketing automation
│   │   ├── api/
│   │   │   ├── payments.ts           # Payment gateway integration
│   │   │   ├── reports.ts            # Report generation
│   │   │   └── exports.ts            # Data export handlers
│   │   ├── services/
│   │   │   ├── inventory.service.ts
│   │   │   ├── accounting.service.ts
│   │   │   ├── notification.service.ts
│   │   │   └── analytics.service.ts
│   │   └── utils/
│   │       ├── firestore.ts
│   │       └── validators.ts
│   ├── tsconfig.json
│   └── package.json
│
├── firestore.rules                   # Security rules
├── firestore.indexes.json            # Composite indexes
├── storage.rules                     # Storage security rules
├── firebase.json                     # Firebase project config
├── .firebaserc                       # Firebase project aliases
├── turbo.json                        # Turborepo config
├── pnpm-workspace.yaml               # pnpm workspace config
├── package.json                      # Root package.json
├── .env.example                      # Environment variables template
├── .eslintrc.json                    # ESLint config
├── .prettierrc                       # Prettier config
└── docs/                             # This documentation folder
```

---

## 3. Authentication & Authorization

### Firebase Authentication Flow

```
User Login
  ├─ Email/Password (staff, admin)
  ├─ Phone Number (optional for customers)
  └─ PIN Code (quick re-auth for staff during shifts)
      │
      ▼
Firebase Auth → JWT Token with Custom Claims
      │
      ├─ claims.role: "super_admin" | "merchant_owner" | "manager" | "cashier" | "kitchen" | "floor_staff"
      ├─ claims.merchantId: "merchant_abc123"
      ├─ claims.permissions: ["menu.read", "orders.write", ...]
      └─ claims.organizationId: "org_xyz789"
      │
      ▼
Next.js Middleware (middleware.ts)
      │
      ├─ Verify token on every request
      ├─ Check route permissions against claims
      ├─ Redirect unauthorized users
      └─ Inject user context into request
```

### Customer Authentication (Lightweight)
- No login required for menu browsing and ordering
- Optional: phone number for order tracking across visits
- Session managed via localStorage + Firestore anonymous auth
- Customer data collected only with consent (PDPA compliant)

### Staff Authentication
- Email/password for initial login
- Quick PIN re-auth during active shift (avoid repeated full login)
- Session timeout: 8 hours for staff, 1 hour for admin
- Manager override PIN for restricted operations (voids, refunds, discounts)

---

## 4. Database Design (Cloud Firestore)

### Collection Architecture

```
firestore/
├── organizations/                    # Top-level tenant
│   └── {orgId}/
│       ├── name, settings, plan, createdAt
│       ├── merchants/ (subcollection)
│       │   └── {merchantId}/
│       │       ├── name, type, logo, settings, bankAccount
│       │       ├── menuCategories/ (subcollection)
│       │       │   └── {categoryId}/ { name, sortOrder, image, active, schedule }
│       │       ├── menuItems/ (subcollection)
│       │       │   └── {itemId}/ { name, price, cost, photos[], recipe{}, modifiers[], ... }
│       │       ├── inventory/ (subcollection)
│       │       │   └── {itemId}/ { name, sku, quantity, unit, cost, minStock, reorderPoint }
│       │       ├── stockMovements/ (subcollection)
│       │       │   └── {movementId}/ { itemId, type, quantity, reason, userId, timestamp }
│       │       ├── tables/ (subcollection)
│       │       │   └── {tableId}/ { number, capacity, status, currentOrderId, zone }
│       │       └── staff/ (subcollection)
│       │           └── {staffId}/ { name, role, pin, schedule, active }
│       │
│       └── events/ (subcollection)
│           └── {eventId}/
│               ├── name, dateRange, location, merchantIds[], settings
│               └── settlements/ (subcollection)
│
├── orders/                           # Root collection for fast queries
│   └── {orderId}/
│       ├── organizationId, merchantId, tableId
│       ├── status: "PLACED" | "CONFIRMED" | "PREPARING" | "READY" | "SERVED" | "COMPLETED"
│       ├── type: "DINE_IN" | "TAKEAWAY" | "DELIVERY"
│       ├── items[]: { itemId, name, quantity, price, modifiers[], status, stationId }
│       ├── subtotal, discount, tax, serviceCharge, total
│       ├── customerId?, staffId, createdAt, updatedAt
│       ├── statusHistory[]: { status, timestamp, userId }
│       └── payments/ (subcollection)
│           └── {paymentId}/ { method, amount, reference, status, timestamp }
│
├── customers/                        # Shared customer database
│   └── {customerId}/
│       ├── phone, email, name, preferences
│       ├── loyaltyPoints, tier
│       ├── totalSpent, visitCount, lastVisit
│       └── tags[]
│
├── transactions/                     # Financial transactions (accounting)
│   └── {transactionId}/
│       ├── organizationId, merchantId
│       ├── type: "SALE" | "REFUND" | "EXPENSE" | "ADJUSTMENT"
│       ├── journalEntries[]: { accountCode, debit, credit, description }
│       ├── amount, reference, timestamp
│       └── approvedBy?, notes
│
├── reports/                          # Pre-computed report data
│   └── {reportId}/
│       ├── type: "DAILY_SUMMARY" | "WEEKLY_PL" | "MONTHLY_REVIEW"
│       ├── merchantId, period, data{}
│       └── generatedAt
│
└── systemConfig/                     # Platform-level settings
    └── {configId}/
        ├── taxRates, currencies, defaultSettings
        └── featureFlags{}
```

### Key Design Decisions

**1. Denormalization for Read Performance**
- Order items embed item name and price at time of order (not reference)
- This prevents menu changes from affecting historical orders
- Customer name embedded in orders for quick display

**2. Root-Level Orders Collection**
- Orders at root (not nested under merchants) for cross-merchant queries
- Filtered by `organizationId` and `merchantId` in security rules
- Enables event-level analytics across merchants

**3. Distributed Counters for High-Frequency Updates**
- Daily revenue counter uses sharded counters (avoid 1 write/sec limit)
- Order sequence numbers use Cloud Functions for atomic increment

**4. Composite Indexes**
Required Firestore indexes (defined in `firestore.indexes.json`):
- `orders`: merchantId + status + createdAt (desc)
- `orders`: merchantId + createdAt (desc)
- `orders`: organizationId + status + createdAt (desc)
- `stockMovements`: itemId + timestamp (desc)
- `transactions`: merchantId + type + timestamp (desc)

---

## 5. Real-Time Data Flow

### Order Lifecycle (Real-Time)

```
Customer places order
  │
  ▼ [Firestore write: orders/{id}]
  │
  ├──→ Cashier screen (onSnapshot listener on orders collection)
  ├──→ KDS screen (onSnapshot listener, filtered by station)
  ├──→ Staff mobile (onSnapshot listener, filtered by assigned tables)
  └──→ Cloud Function trigger (onOrderCreated)
        ├── Validate order
        ├── Deduct inventory (batch write)
        ├── Update table status
        ├── Send push notification to kitchen
        └── Update daily revenue counter

Cook marks item ready
  │
  ▼ [Firestore update: orders/{id}.items[n].status]
  │
  ├──→ Customer tracking page updates automatically
  ├──→ Staff mobile shows "ready to serve" alert
  └──→ Cloud Function trigger (onOrderUpdated)
        └── If all items ready → update order status to READY
```

### Firestore Listener Strategy

```typescript
// Staff dashboard: listen to active orders for merchant
const ordersQuery = query(
  collection(db, 'orders'),
  where('merchantId', '==', currentMerchantId),
  where('status', 'in', ['PLACED', 'CONFIRMED', 'PREPARING', 'READY']),
  orderBy('createdAt', 'desc'),
  limit(50)
);

const unsubscribe = onSnapshot(ordersQuery, (snapshot) => {
  snapshot.docChanges().forEach((change) => {
    if (change.type === 'added') handleNewOrder(change.doc);
    if (change.type === 'modified') handleOrderUpdate(change.doc);
    if (change.type === 'removed') handleOrderRemoved(change.doc);
  });
});
```

---

## 6. Security Rules

### Firestore Security Rules Structure

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {

    // Helper functions
    function isAuthenticated() {
      return request.auth != null;
    }
    function hasRole(role) {
      return request.auth.token.role == role;
    }
    function belongsToOrg(orgId) {
      return request.auth.token.organizationId == orgId;
    }
    function belongsToMerchant(merchantId) {
      return request.auth.token.merchantId == merchantId;
    }

    // Organizations
    match /organizations/{orgId} {
      allow read: if isAuthenticated() && belongsToOrg(orgId);
      allow write: if hasRole('super_admin');

      // Merchants within organization
      match /merchants/{merchantId}/{document=**} {
        allow read: if belongsToOrg(orgId);
        allow write: if belongsToMerchant(merchantId)
                     && hasRole('merchant_owner') || hasRole('manager');
      }
    }

    // Orders (root collection for performance)
    match /orders/{orderId} {
      // Customer can create orders (anonymous auth)
      allow create: if true;
      // Customer can read their own orders
      allow read: if resource.data.customerId == request.auth.uid
                  || belongsToMerchant(resource.data.merchantId);
      // Staff can update orders for their merchant
      allow update: if belongsToMerchant(resource.data.merchantId)
                    && isAuthenticated();
    }

    // Customers
    match /customers/{customerId} {
      allow read: if isAuthenticated();
      allow write: if hasRole('manager') || hasRole('super_admin');
    }

    // Transactions (accounting)
    match /transactions/{transId} {
      allow read: if belongsToMerchant(resource.data.merchantId);
      allow write: if hasRole('accountant') || hasRole('manager')
                   || hasRole('super_admin');
    }
  }
}
```

---

## 7. Cost Optimization Strategy

### Firebase Free Tier Usage Plan

**Daily Budget for MVP (40 customers/Saturday):**
- Reads: ~5,000/day (well within 50k free limit)
  - Menu browsing: ~100 reads × 40 customers = 4,000
  - Staff/admin operations: ~1,000
- Writes: ~2,000/day (well within 20k free limit)
  - Orders: ~200 (40 orders × 5 writes each)
  - Inventory updates: ~200
  - Other: ~1,600
- Storage: ~500MB (menu photos, receipts)
- Functions: ~500 invocations/day

**Optimization Techniques:**
1. **Client-side caching** with TanStack Query (5-minute stale time for menus)
2. **Firestore offline persistence** enabled for all apps
3. **Batch reads** — fetch menu categories + items in single query
4. **Optimistic UI updates** — update UI before server confirms
5. **Image optimization** — WebP format, lazy loading, CDN caching
6. **Pagination** — never load more than 50 documents at once
7. **Aggregation** — pre-compute daily summaries via Cloud Functions (avoid re-querying)
8. **Selective listeners** — only subscribe to data currently visible on screen

### Cost Scaling Estimates

| Scale | Monthly Reads | Monthly Writes | Estimated Cost |
|---|---|---|---|
| MVP (40 customers/week) | 20k | 8k | **$0 (free tier)** |
| Growth (200 customers/week) | 100k | 40k | **$0 (free tier)** |
| Scale (1000 customers/week) | 500k | 200k | **~$5/month** |
| Large (5000 customers/week) | 2.5M | 1M | **~$50/month** |

---

## 8. Deployment Strategy

### Environments
1. **Local:** Firebase Emulator Suite + Next.js dev server
2. **Staging:** Firebase project `pos-staging` + Vercel preview
3. **Production:** Firebase project `pos-production` + Vercel production

### CI/CD Pipeline (GitHub Actions)

```yaml
# .github/workflows/deploy.yml
name: Deploy
on:
  push:
    branches: [main, staging]

jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: pnpm/action-setup@v2
      - run: pnpm install
      - run: pnpm lint
      - run: pnpm test
      - run: pnpm build

  deploy-functions:
    needs: test
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - run: pnpm install
      - run: npx firebase deploy --only functions

  deploy-web:
    needs: test
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: amondnet/vercel-action@v25
        with:
          vercel-token: ${{ secrets.VERCEL_TOKEN }}
          vercel-org-id: ${{ secrets.VERCEL_ORG_ID }}
          vercel-project-id: ${{ secrets.VERCEL_PROJECT_ID }}

  deploy-rules:
    needs: test
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - run: npx firebase deploy --only firestore:rules,storage
```

### Environment Variables

```env
# .env.example
# Firebase Config
NEXT_PUBLIC_FIREBASE_API_KEY=
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=
NEXT_PUBLIC_FIREBASE_PROJECT_ID=
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=
NEXT_PUBLIC_FIREBASE_APP_ID=

# Payment Gateway
OMISE_PUBLIC_KEY=
OMISE_SECRET_KEY=

# Email Service
SENDGRID_API_KEY=

# App Config
NEXT_PUBLIC_APP_URL=
NEXT_PUBLIC_APP_ENV=development|staging|production
```

---

## 9. Performance Targets

| Metric | Target | Measurement |
|---|---|---|
| First Contentful Paint (Customer Menu) | < 1.5s | Lighthouse |
| Time to Interactive (Customer Menu) | < 3.0s | Lighthouse |
| Lighthouse Performance Score | > 90 | Lighthouse |
| API Response Time (p95) | < 500ms | Firebase Performance |
| Real-time Update Latency | < 2s | Custom monitoring |
| Offline Recovery Time | < 5s | Manual testing |
| Bundle Size (Customer Menu) | < 150KB gzipped | webpack-bundle-analyzer |
| Bundle Size (Admin Dashboard) | < 500KB gzipped | webpack-bundle-analyzer |

---

## 10. Monitoring & Error Handling

### Monitoring Stack
- **Firebase Performance Monitoring** — page loads, API latency
- **Firebase Crashlytics** — client-side error tracking (via web SDK)
- **Cloud Functions Logs** — server-side error tracking
- **Custom Alerts** — Firebase Cloud Monitoring for Firestore quotas

### Error Handling Strategy
```typescript
// Global error boundary pattern
// features/{feature}/services/orderService.ts
export const createOrder = async (orderData: CreateOrderInput): Promise<Order> => {
  try {
    const docRef = await addDoc(collection(db, 'orders'), {
      ...orderData,
      status: 'PLACED',
      createdAt: serverTimestamp(),
    });
    return { id: docRef.id, ...orderData };
  } catch (error) {
    if (error instanceof FirebaseError) {
      switch (error.code) {
        case 'permission-denied':
          throw new AppError('UNAUTHORIZED', 'You do not have permission');
        case 'unavailable':
          // Queue for offline sync
          return queueOfflineOrder(orderData);
        default:
          throw new AppError('FIREBASE_ERROR', error.message);
      }
    }
    throw new AppError('UNKNOWN_ERROR', 'Failed to create order');
  }
};
```

---

**Next:** `05-database-schema.md` — Detailed field-level schema for all Firestore collections  
**Next:** `06-development-guide.md` — Setup instructions and coding conventions for AI-assisted development
