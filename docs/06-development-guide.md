# POS Platform — Development Guide

**Project:** Don't Miss This Saturday POS Platform  
**Version:** 1.0 | **Date:** March 2026  
**Purpose:** AI-Assisted Development Reference for Windsurf / Cursor IDEs

---

## 1. Prerequisites

### Required Software
- **Node.js** 20+ LTS
- **pnpm** 8+ (`npm install -g pnpm`)
- **Firebase CLI** (`npm install -g firebase-tools`)
- **Git** 2.40+

### Required Accounts
- **Firebase** — Google account with Firebase project created
- **Vercel** — For deployment (free tier)
- **GitHub** — Source control

---

## 2. Project Setup

### Step 1: Initialize Monorepo

```bash
mkdir pos-platform && cd pos-platform
pnpm init
```

### Step 2: Configure pnpm Workspace

```yaml
# pnpm-workspace.yaml
packages:
  - 'apps/*'
  - 'packages/*'
  - 'functions'
```

### Step 3: Create Next.js App

```bash
pnpm create next-app apps/web --typescript --tailwind --eslint --app --src-dir
cd apps/web
pnpm add antd @ant-design/icons @ant-design/cssinjs
pnpm add formik yup zustand @tanstack/react-query
pnpm add framer-motion recharts @tanstack/react-table
pnpm add clsx dayjs numeral lucide-react
pnpm add firebase
pnpm add -D @types/numeral
```

### Step 4: Setup Firebase

```bash
# From project root
firebase login
firebase init
# Select: Firestore, Functions, Storage, Hosting, Emulators
# Use TypeScript for Functions
```

### Step 5: Configure Firebase Functions

```bash
cd functions
pnpm add firebase-admin firebase-functions
pnpm add -D typescript @types/node
```

---

## 3. Configuration Files

### TypeScript Config (`apps/web/tsconfig.json`)
```json
{
  "compilerOptions": {
    "strict": true,
    "noImplicitAny": true,
    "strictNullChecks": true,
    "noUnusedLocals": true,
    "noUnusedParameters": true,
    "target": "ES2017",
    "lib": ["dom", "dom.iterable", "esnext"],
    "allowJs": true,
    "skipLibCheck": true,
    "forceConsistentCasingInFileNames": true,
    "noEmit": true,
    "esModuleInterop": true,
    "module": "esnext",
    "moduleResolution": "bundler",
    "resolveJsonModule": true,
    "isolatedModules": true,
    "jsx": "preserve",
    "incremental": true,
    "plugins": [{ "name": "next" }],
    "paths": {
      "@/*": ["./src/*"],
      "@/features/*": ["./src/features/*"],
      "@/components/*": ["./src/components/*"],
      "@/lib/*": ["./src/lib/*"],
      "@/types/*": ["./src/types/*"]
    }
  },
  "include": ["next-env.d.ts", "**/*.ts", "**/*.tsx", ".next/types/**/*.ts"],
  "exclude": ["node_modules"]
}
```

### ESLint Config (`.eslintrc.json`)
```json
{
  "extends": [
    "next/core-web-vitals",
    "plugin:@typescript-eslint/recommended"
  ],
  "plugins": ["@typescript-eslint", "unused-imports"],
  "rules": {
    "unused-imports/no-unused-imports": "error",
    "no-console": ["warn", { "allow": ["warn", "error"] }],
    "@typescript-eslint/no-explicit-any": "error",
    "react-hooks/rules-of-hooks": "error",
    "react-hooks/exhaustive-deps": "warn"
  }
}
```

### Prettier Config (`.prettierrc`)
```json
{
  "semi": true,
  "singleQuote": true,
  "tabWidth": 2,
  "trailingComma": "es5",
  "printWidth": 100,
  "bracketSpacing": true,
  "arrowParens": "always"
}
```

### Tailwind Config (`apps/web/tailwind.config.ts`)
```typescript
import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./src/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    extend: {
      colors: {
        // Customer theme (cute note paper)
        paper: {
          cream: '#FFF8F0',
          warm: '#FDF5E6',
          line: '#E8D5B7',
          brown: '#8B7355',
          ink: '#2D2D2D',
          accent: '#E74C3C',
          highlight: '#FFEAA7',
          stamp: '#D63031',
        },
        // Admin/Staff theme (professional)
        brand: {
          primary: '#1890FF',
          secondary: '#722ED1',
          success: '#52C41A',
          warning: '#FAAD14',
          error: '#FF4D4F',
          dark: '#141414',
        },
      },
      fontFamily: {
        handwritten: ['Caveat', 'Patrick Hand', 'cursive'],
        clean: ['Inter', 'Noto Sans Thai', 'sans-serif'],
      },
      backgroundImage: {
        'paper-texture': "url('/images/textures/paper-grain.png')",
        'notebook-lines': "url('/images/textures/notebook-lines.svg')",
      },
      animation: {
        'page-flip': 'pageFlip 0.5s ease-in-out',
        'stamp-press': 'stampPress 0.3s ease-out',
        'check-mark': 'checkMark 0.4s ease-in-out',
      },
    },
  },
  plugins: [],
  // Important: Don't purge Ant Design classes
  corePlugins: {
    preflight: false,
  },
};

export default config;
```

---

## 4. Coding Conventions

### File Naming
- Components: `PascalCase.tsx` (e.g., `OrderCard.tsx`)
- Hooks: `camelCase.ts` prefixed with `use` (e.g., `useOrders.ts`)
- Services: `camelCase.ts` suffixed with `.service` (e.g., `order.service.ts`)
- Types: `camelCase.ts` (e.g., `order.ts`)
- Schemas: `camelCase.ts` suffixed with `.schema` (e.g., `order.schema.ts`)
- Utils: `camelCase.ts` (e.g., `currency.ts`)

### Feature Module Structure
```
features/
└── orders/
    ├── components/
    │   ├── OrderCard.tsx           # UI component
    │   ├── OrderList.tsx
    │   ├── OrderDetail.tsx
    │   └── CreateOrderForm.tsx
    ├── hooks/
    │   ├── useOrders.ts            # Data fetching hook
    │   ├── useOrderActions.ts      # Mutations hook
    │   └── useOrderRealtime.ts     # Real-time listener hook
    ├── services/
    │   └── order.service.ts        # Firestore operations
    ├── schemas/
    │   └── order.schema.ts         # Yup validation schemas
    └── types.ts                    # Feature-specific types
```

### Component Pattern
```typescript
// features/orders/components/OrderCard.tsx
'use client';

import { Card, Tag, Typography } from 'antd';
import clsx from 'clsx';
import { Order } from '@/types/order';

type OrderCardProps = {
  order: Order;
  onSelect: (orderId: string) => void;
  isActive?: boolean;
};

export const OrderCard = ({ order, onSelect, isActive = false }: OrderCardProps) => {
  return (
    <Card
      className={clsx(
        'cursor-pointer transition-shadow',
        isActive && 'ring-2 ring-brand-primary'
      )}
      onClick={() => onSelect(order.id)}
    >
      <Typography.Text strong>{order.orderNumber}</Typography.Text>
      <Tag color={getStatusColor(order.status)}>{order.status}</Tag>
    </Card>
  );
};
```

### Hook Pattern
```typescript
// features/orders/hooks/useOrders.ts
import { useQuery } from '@tanstack/react-query';
import { getOrders } from '../services/order.service';
import { useMerchant } from '@/lib/hooks/useMerchant';

export const useOrders = (status?: string) => {
  const { merchantId } = useMerchant();

  return useQuery({
    queryKey: ['orders', merchantId, status],
    queryFn: () => getOrders(merchantId, status),
    staleTime: 30 * 1000, // 30 seconds
    refetchOnWindowFocus: true,
  });
};
```

### Service Pattern
```typescript
// features/orders/services/order.service.ts
import {
  collection,
  query,
  where,
  orderBy,
  limit,
  getDocs,
  addDoc,
  updateDoc,
  doc,
  serverTimestamp,
  Timestamp,
} from 'firebase/firestore';
import { db } from '@/lib/firebase/config';
import { Order, CreateOrderInput } from '@/types/order';

export const getOrders = async (
  merchantId: string,
  status?: string
): Promise<Order[]> => {
  const constraints = [
    where('merchantId', '==', merchantId),
    orderBy('createdAt', 'desc'),
    limit(50),
  ];

  if (status) {
    constraints.splice(1, 0, where('status', '==', status));
  }

  const q = query(collection(db, 'orders'), ...constraints);
  const snapshot = await getDocs(q);

  return snapshot.docs.map((doc) => ({
    id: doc.id,
    ...doc.data(),
  })) as Order[];
};

export const createOrder = async (input: CreateOrderInput): Promise<string> => {
  const docRef = await addDoc(collection(db, 'orders'), {
    ...input,
    status: 'PLACED',
    statusHistory: [{
      status: 'PLACED',
      timestamp: Timestamp.now(),
      userId: null,
      notes: 'Order placed by customer',
    }],
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  });
  return docRef.id;
};
```

### Schema Pattern (Formik + Yup)
```typescript
// features/orders/schemas/order.schema.ts
import * as yup from 'yup';

export const createOrderSchema = yup.object({
  tableId: yup.string().required('Table is required'),
  items: yup
    .array()
    .of(
      yup.object({
        menuItemId: yup.string().required(),
        quantity: yup.number().min(1).required(),
        modifiers: yup.array().of(
          yup.object({
            groupName: yup.string().required(),
            optionName: yup.string().required(),
            priceAdjustment: yup.number().required(),
          })
        ),
        notes: yup.string().max(200),
      })
    )
    .min(1, 'At least one item required'),
  specialInstructions: yup.string().max(500),
});
```

### Real-Time Listener Pattern
```typescript
// features/orders/hooks/useOrderRealtime.ts
import { useEffect, useState } from 'react';
import {
  collection,
  query,
  where,
  orderBy,
  onSnapshot,
} from 'firebase/firestore';
import { db } from '@/lib/firebase/config';
import { Order } from '@/types/order';

export const useOrderRealtime = (merchantId: string) => {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const q = query(
      collection(db, 'orders'),
      where('merchantId', '==', merchantId),
      where('status', 'in', ['PLACED', 'CONFIRMED', 'PREPARING', 'READY']),
      orderBy('createdAt', 'desc')
    );

    const unsubscribe = onSnapshot(q, (snapshot) => {
      const updatedOrders = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      })) as Order[];
      setOrders(updatedOrders);
      setLoading(false);
    });

    return () => unsubscribe();
  }, [merchantId]);

  return { orders, loading };
};
```

---

## 5. Firebase Configuration

### Firebase Init (`src/lib/firebase/config.ts`)
```typescript
import { initializeApp, getApps } from 'firebase/app';
import { getAuth, connectAuthEmulator } from 'firebase/auth';
import { getFirestore, connectFirestoreEmulator } from 'firebase/firestore';
import { getStorage, connectStorageEmulator } from 'firebase/storage';
import { getFunctions, connectFunctionsEmulator } from 'firebase/functions';

const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
};

const app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApps()[0];

export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);
export const functions = getFunctions(app, 'asia-southeast1');

// Connect to emulators in development
if (process.env.NEXT_PUBLIC_APP_ENV === 'development') {
  connectAuthEmulator(auth, 'http://localhost:9099');
  connectFirestoreEmulator(db, 'localhost', 8080);
  connectStorageEmulator(storage, 'localhost', 9199);
  connectFunctionsEmulator(functions, 'localhost', 5001);
}

export default app;
```

---

## 6. Development Workflow

### Local Development
```bash
# Terminal 1: Start Firebase Emulators
firebase emulators:start

# Terminal 2: Start Next.js dev server
cd apps/web && pnpm dev

# Terminal 3: Watch Cloud Functions
cd functions && pnpm build:watch
```

### Testing
```bash
# Unit tests
pnpm test

# E2E tests
pnpm test:e2e

# Lint
pnpm lint

# Type check
pnpm type-check
```

### Build & Deploy
```bash
# Build all
pnpm build

# Deploy functions only
firebase deploy --only functions

# Deploy rules only
firebase deploy --only firestore:rules

# Deploy everything
firebase deploy
```

---

## 7. Implementation Priority (Phase 1 MVP)

### Sprint 1 (Week 1-2): Foundation
1. Project scaffolding with monorepo setup
2. Firebase configuration and emulator setup
3. Authentication (email/password + anonymous for customers)
4. Base layouts: CustomerLayout, StaffLayout, AdminLayout
5. Route structure and navigation

### Sprint 2 (Week 3-4): Menu & Customer
1. Menu management CRUD (admin)
2. Customer QR menu page with note paper theme
3. Menu browsing with categories and search
4. Cart functionality with localStorage persistence
5. Order placement flow

### Sprint 3 (Week 5-6): Orders & Kitchen
1. Order real-time listeners
2. Kitchen Display System (KDS)
3. Order status management
4. Staff mobile order view
5. Table management

### Sprint 4 (Week 7-8): Payments & Cashier
1. Cashier interface
2. Bill generation and splitting
3. Cash and PromptPay payment flows
4. Receipt generation
5. Shift management (open/close register)

### Sprint 5 (Week 9-10): Inventory
1. Inventory item CRUD
2. Recipe-based auto-deduction
3. Stock movement tracking
4. Low stock alerts
5. Purchase order basics

### Sprint 6 (Week 11-12): Reporting & Polish
1. Daily summary reports
2. Basic P&L
3. Sales dashboard
4. Performance optimization
5. Bug fixes and UX polish

### Phase 2+ (After MVP validated):
- Multi-merchant event management
- Full accounting module
- Advanced analytics
- Marketing automation
- Loyalty program

---

## 8. Key Libraries Quick Reference

| Task | Library | Import |
|---|---|---|
| Firebase Auth | `firebase/auth` | `import { signInWithEmailAndPassword } from 'firebase/auth'` |
| Firestore CRUD | `firebase/firestore` | `import { collection, getDocs, addDoc } from 'firebase/firestore'` |
| Real-time | `firebase/firestore` | `import { onSnapshot } from 'firebase/firestore'` |
| Forms | `formik` + `yup` | `import { Formik, Form, Field } from 'formik'` |
| State | `zustand` | `import { create } from 'zustand'` |
| Server State | `@tanstack/react-query` | `import { useQuery, useMutation } from '@tanstack/react-query'` |
| UI Components | `antd` | `import { Button, Table, Modal } from 'antd'` |
| Styling | `clsx` | `import clsx from 'clsx'` |
| Dates | `dayjs` | `import dayjs from 'dayjs'` |
| Currency | `numeral` | `import numeral from 'numeral'` |
| Animation | `framer-motion` | `import { motion, AnimatePresence } from 'framer-motion'` |
| Charts | `recharts` | `import { BarChart, Bar, XAxis, YAxis } from 'recharts'` |
| Icons | `lucide-react` | `import { ShoppingCart, ChefHat } from 'lucide-react'` |

---

## 9. Environment Setup Checklist

```
□ Node.js 20+ installed
□ pnpm installed globally
□ Firebase CLI installed and logged in
□ Firebase project created (Blaze plan for Functions)
□ Firestore database created (Asia-Southeast1 region)
□ Firebase Authentication enabled (Email/Password + Anonymous)
□ Cloud Storage bucket created
□ .env.local created with Firebase config values
□ Firebase emulators configured and running
□ Next.js dev server running
□ Git repository initialized with .gitignore
□ ESLint and Prettier configured
□ TypeScript strict mode verified
```

---

## 10. AI Development Tips

When using Windsurf or Cursor AI to develop this project:

1. **Reference these docs** — Point AI to specific document files for context
2. **One feature at a time** — Follow the sprint plan, complete one module before moving to next
3. **Type-first** — Always define TypeScript types before implementing services
4. **Schema-first** — Create Yup schemas before building forms
5. **Test as you go** — Write tests alongside feature code
6. **Use the patterns** — Follow the component/hook/service patterns above consistently
7. **Check Firestore rules** — Update security rules when adding new collections
8. **Run emulators** — Always develop against local emulators, not production

### Useful AI Prompts for Development
- "Create the menu management feature following the pattern in 06-development-guide.md"
- "Implement the order service based on the Order type in 05-database-schema.md"
- "Build the customer QR menu page with the cute note paper theme described in 02-user-journeys.md"
- "Add real-time order listener for the KDS following the useOrderRealtime pattern"
- "Create the cashier payment flow based on FR-PAY requirements in 03-functional-requirements-part1.md"

---

**Document Index:**
1. `01-executive-summary.md` — Project overview, vision, market analysis
2. `02-user-journeys.md` — Personas, detailed user flows for all 4 journeys
3. `03-functional-requirements-part1.md` — Menu, Inventory, Orders, Payments modules
4. `03-functional-requirements-part2.md` — Accounting, Operations, Analytics, Marketing, Permissions
5. `04-technical-architecture.md` — Tech stack, system design, database, deployment
6. `05-database-schema.md` — Detailed Firestore collection schemas with TypeScript types
7. `06-development-guide.md` — Setup, coding conventions, implementation plan (this file)
