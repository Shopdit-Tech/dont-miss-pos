# Firebase Setup & Deployment Guide

## 1. Create Firebase Project

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Click **"Add project"**
3. Enter project name: `dont-miss-this-saturday` (or your preferred name)
4. Disable Google Analytics (optional, can enable later)
5. Click **"Create project"**

## 2. Get Firebase Config Values

1. In Firebase Console, click the **gear icon** (Project Settings)
2. Scroll to **"Your apps"** section
3. Click the **Web icon** (`</>`) to add a web app
4. Register app name: `DMTS POS Web`
5. Firebase will show your config:

```javascript
const firebaseConfig = {
  apiKey: "AIzaSy...",           // → NEXT_PUBLIC_FIREBASE_API_KEY
  authDomain: "xxx.firebaseapp.com",  // → NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN
  projectId: "xxx",             // → NEXT_PUBLIC_FIREBASE_PROJECT_ID
  storageBucket: "xxx.appspot.com",   // → NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET
  messagingSenderId: "123456",  // → NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID
  appId: "1:123:web:abc"        // → NEXT_PUBLIC_FIREBASE_APP_ID
};
```

6. Copy these values into your `.env.local` file:

```bash
# Create .env.local in apps/web/
cp ../../.env.example .env.local
# Then fill in the values from Firebase Console
```

## 3. Enable Firebase Services

### Authentication
1. Firebase Console → **Authentication** → **Get started**
2. Click **Sign-in method** tab
3. Enable **Email/Password** provider
4. Click **Save**

### Firestore Database
1. Firebase Console → **Firestore Database** → **Create database**
2. Select **Start in production mode**
3. Choose location: **asia-southeast1 (Singapore)** (closest to Bangkok)
4. Click **Enable**

### Storage (for images)
1. Firebase Console → **Storage** → **Get started**
2. Start in production mode
3. Choose same location as Firestore

## 4. Deploy Security Rules

```bash
# Install Firebase CLI (if not installed)
npm install -g firebase-tools

# Login to Firebase
firebase login

# Initialize (from project root: pos-platform/)
firebase init
# Select: Firestore, Storage
# Use existing project → select your project
# Accept default file names (firestore.rules, storage.rules)

# Deploy rules
firebase deploy --only firestore:rules,storage:rules
```

## 5. Deploy the Web App

### Option A: Vercel (Recommended for Next.js)

1. Push your code to GitHub
2. Go to [vercel.com](https://vercel.com) → **New Project**
3. Import your GitHub repo
4. Set **Root Directory** to `apps/web`
5. Add environment variables (from step 2):
   - `NEXT_PUBLIC_FIREBASE_API_KEY`
   - `NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN`
   - `NEXT_PUBLIC_FIREBASE_PROJECT_ID`
   - `NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET`
   - `NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID`
   - `NEXT_PUBLIC_FIREBASE_APP_ID`
   - `NEXT_PUBLIC_APP_ENV` = `production`
6. Click **Deploy**

Your app will be live at `https://your-project.vercel.app`

### Option B: Firebase Hosting

```bash
# From apps/web/
pnpm next build

# From project root
firebase init hosting
# Public directory: apps/web/.next
# Single-page app: No
# Set up automatic builds: No

firebase deploy --only hosting
```

## 6. First-Time Setup Flow

After deployment:

1. Visit your app URL → `/register`
2. Create your account (email + password)
3. Fill in business details (org name, type)
4. Create first merchant location
5. You'll be redirected to the admin dashboard
6. Start adding menu items, categories, and staff

## 7. Generate QR Codes for Tables

Your customer menu URL format:
```
https://your-domain.com/menu/{merchantId}/{tableId}
```

- `merchantId`: Found in Firestore under `organizations/{orgId}/merchants/{merchantId}`
- `tableId`: Any identifier you choose (e.g., `T1`, `T2`, `bar-1`)

Use any QR code generator to create QR codes for each table pointing to these URLs.

## Quick Reference

| Service | Console URL |
|---------|-------------|
| Firebase Console | https://console.firebase.google.com |
| Vercel Dashboard | https://vercel.com/dashboard |
| Firestore Data | Firebase Console → Firestore Database |
| Auth Users | Firebase Console → Authentication → Users |
