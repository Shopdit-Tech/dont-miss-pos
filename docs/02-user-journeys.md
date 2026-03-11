# POS Platform — User Journeys & Personas

## Document Info
- **Project:** Don't Miss This Saturday POS Platform
- **Version:** 1.0 | **Date:** March 2026

---

## 1. User Personas

### Persona 1: Customer (End User — "Nattie")
- **Age:** 22-35 | **Tech-savvy:** High
- **Context:** Arrives at event, scans QR code on table to browse menu and place order
- **Goals:** Quick ordering, beautiful experience worth sharing on Instagram, easy payment
- **Pain Points:** Waiting for servers, confusing menus, slow payments
- **Device:** Smartphone (iOS/Android browser — no app install)

### Persona 2: Floor Staff / Waiter ("Beam")
- **Role:** Front-line employee — greets customers, takes orders, handles issues
- **Context:** Walking around the venue with personal smartphone
- **Goals:** Quick access to orders, table status, fast payment collection
- **Pain Points:** Juggling multiple tables, order mistakes, communication gaps with kitchen
- **Device:** Personal smartphone (PWA)

### Persona 3: Cashier / Bartender ("Fern")
- **Role:** Finance & Bar Manager — processes payments, manages bar operations
- **Context:** Stationed at the bar/cashier counter with tablet or laptop
- **Goals:** Accurate billing, fast payment processing, stock tracking, revenue monitoring
- **Pain Points:** Manual counting, bill splitting complexity, stock discrepancies
- **Device:** Tablet (iPad) or Laptop

### Persona 4: Kitchen Staff / Cook ("Chef Korn")
- **Role:** Food preparation and cooking
- **Context:** Stationed at cooking area with wall-mounted display or tablet
- **Goals:** Clear order visibility, priority management, ingredient tracking
- **Pain Points:** Missing orders, unclear modifications, ingredient shortages
- **Device:** Wall-mounted screen or dedicated tablet

### Persona 5: Business Owner / Admin ("Boss Gdrom")
- **Role:** Brand Director & Platform Super Admin
- **Context:** Managing multiple merchants, events, full business operations
- **Goals:** Complete business visibility, financial control, growth optimization
- **Pain Points:** Data silos, manual reporting, lack of real-time insights
- **Device:** Laptop/Desktop (primary), Mobile (secondary for quick checks)

### Persona 6: Merchant Partner ("San Made Owner")
- **Role:** Partner vendor operating within the platform/event
- **Context:** Manages their own menu, inventory, and staff within the shared platform
- **Goals:** Independent operations within shared events, fair revenue sharing
- **Pain Points:** Revenue tracking transparency, inventory management, order coordination
- **Device:** Tablet or Laptop

---

## 2. User Journey 1 — Customer QR Ordering

### Flow Overview
```
Scan QR → Landing Page → Browse Menu → Add to Cart → Review Order → Place Order → Track Order → Pay → Rate Experience
```

### Detailed Steps

**Step 1: QR Code Scan**
- Customer sits at table → scans QR code printed on table card
- QR encodes: `https://menu.domain.com/{merchantId}/{tableId}`
- Opens in mobile browser — NO app installation required

**Step 2: Welcome Landing Page (Cute Note Paper Theme)**
- Hand-drawn style header: event name, date, table number
- Paper texture background with warm cream/brown tones
- Cute doodle icons for categories (food, drinks, specials)
- Small weather/mood widget like the inspiration image
- "Today's Specials" highlighted with star doodles

**Step 3: Browse Menu**
- Categories displayed as notebook tabs
- Menu items styled as handwritten notes with polaroid-style photos
- Each item shows: name, description (handwritten font), price, prep time icon
- Dietary tags as cute stamps (spicy, vegetarian, chef's pick)
- Smooth page-flip animation between categories
- Search bar styled as a pencil icon

**Step 4: Item Detail & Customization**
- Tap item → expands as a note card overlay
- Larger photo, full description
- Modifier selection (size, add-ons, special requests)
- Quantity selector with +/- buttons (doodle style)
- "Add to Order" button styled as a checkmark stamp

**Step 5: Cart / Order Review**
- Slide-up panel styled as a torn paper list
- Each item as a checkbox line (like a checklist)
- Subtotal, service charge, VAT breakdown
- Special instructions text field
- "Place Order" button with confirmation animation

**Step 6: Order Placed Confirmation**
- Fun animation: stamp "ORDER RECEIVED" effect
- Order number displayed prominently
- Estimated preparation time
- Real-time status indicator (received → preparing → ready → served)

**Step 7: Order Tracking**
- Live status updates via Firestore real-time listeners
- Visual progress: cute icons for each stage
- Push notification when order is ready (if browser permission granted)
- Option to add more items to existing session

**Step 8: Payment**
- "Request Bill" button when ready
- Bill summary with note paper styling
- Payment options: PromptPay QR, Cash, Credit Card
- Tip option with preset amounts and custom
- Split bill option (by person or by item)

**Step 9: Post-Experience**
- Thank you note with hand-drawn illustrations
- Quick rating (1-5 stars)
- Optional feedback text
- Social sharing prompt: "Share your Saturday?"
- Link to Instagram with pre-formatted hashtag

### UI/UX Design Principles for Customer Journey
- **Theme:** Cute note paper / bullet journal aesthetic
- **Typography:** Mix of handwritten fonts (Caveat, Patrick Hand) + clean sans-serif for prices
- **Colors:** Cream (#FFF8F0), Warm Brown (#8B7355), Soft Black (#2D2D2D), Accent Red (#E74C3C)
- **Textures:** Paper grain, pencil strokes, tape/washi tape decorations
- **Animations:** Page flip, stamp press, checkbox marking, pencil drawing
- **Icons:** Hand-drawn doodle style (custom SVG set)
- **Photos:** Polaroid frame with slight rotation, tape corners

---

## 3. User Journey 2 — Mobile Employee (Floor Staff)

### Flow Overview
```
Login → Dashboard → View Tables → Manage Orders → Collect Payment → End Shift
```

### Detailed Steps

**Step 1: Login & Shift Start**
- Quick login with PIN code (4-6 digits) after initial auth
- Select active shift / auto-detect based on schedule
- Dashboard shows: assigned tables, pending orders, alerts

**Step 2: Table Overview**
- Visual floor map showing all tables with color-coded status
  - 🟢 Available (green)
  - 🟡 Occupied - Active Order (yellow)
  - 🔴 Needs Attention (red)
  - 🔵 Reserved (blue)
  - ⚪ Cleaning (grey)
- Tap table to see current orders and customer details

**Step 3: Order Management**
- View all orders for assigned tables in chronological feed
- Quick add items: search or browse categories
- Modify existing orders (with reason code)
- Cancel items (requires manager approval if already sent to kitchen)
- Mark special notes for kitchen (allergies, VIP, etc.)

**Step 4: Order Status Tracking**
- Real-time updates from kitchen via Firestore
- Notification when order is ready for pickup/serving
- One-tap "Served" confirmation when delivered to table

**Step 5: Payment Collection**
- Generate bill for table (auto-calculates all items + charges)
- Show PromptPay QR on phone screen for customer to scan
- Record cash payment with change calculation
- Split bill functionality
- Apply discount/promo codes (with permission level check)

**Step 6: Table Turnover**
- Mark table as "Cleaning" after guests leave
- Mark table as "Available" when ready
- View table history and time spent

**Step 7: End of Shift**
- Shift summary: orders processed, revenue collected, tips
- Handover notes for next shift
- Cash reconciliation if applicable

---

## 4. User Journey 3 — Cashier / Bar Station

### Flow Overview
```
Login → Open Register → Process Orders → Manage Payments → Track Stock → Close Register
```

### Detailed Steps

**Step 1: Open Register**
- Login with credentials + PIN
- Open cash drawer with starting float amount
- System records opening balance

**Step 2: Order Processing Dashboard**
- Split-screen layout:
  - LEFT: Active orders queue (incoming from QR + staff)
  - RIGHT: Current bill being processed
- Quick-access buttons for popular items (beer, water, mixers)
- Search bar for menu items
- Modifier popup for customizations

**Step 3: Beverage-Specific Features**
- Stock-aware menu: items with low stock show warning, out-of-stock items greyed out
- Bottle service tracking: track pours per bottle for spirits (Regency, Jameson)
- Mixer pairing suggestions: when ordering Regency, auto-suggest sodas and ice
- Tally counter for draft/poured drinks
- Quick reorder button for same drink

**Step 4: Bill Management**
- View all open bills by table
- Add/remove items from active bill
- Apply discounts: percentage, fixed amount, promo code
- Bill splitting options:
  - Split equally by N people
  - Split by selected items per person
  - Custom amount per person
- Merge tables/bills
- Transfer items between tables

**Step 5: Payment Processing**
- Multiple payment methods in single transaction:
  - Cash: auto-calculate change, record in drawer
  - PromptPay: generate QR, verify payment
  - Credit/Debit Card: integration with payment terminal
- Partial payment support (pay some now, rest later)
- Void/refund with manager override PIN
- Print/email receipt

**Step 6: Stock Monitoring**
- Real-time stock levels for all bar items
- Low stock alerts (configurable thresholds from SOP data)
- Quick stock count update (physical count entry)
- Emergency reorder request to manager

**Step 7: Shift Management**
- Real-time revenue vs. target display
- Revenue breakdown: by category, by payment method
- Current shift summary always visible
- Cash drawer audit at any time

**Step 8: Close Register**
- End-of-shift cash count
- System vs. actual cash variance report
- Credit card batch settlement
- Shift report generation (auto-saved + emailed to manager)
- Cash drop/safe deposit recording

---

## 5. User Journey 4 — Kitchen Display System (KDS)

### Flow Overview
```
Login → View Orders → Prioritize → Cook → Mark Complete → Monitor
```

### Detailed Steps

**Step 1: Station Login**
- Simple login per cooking station
- Auto-filter orders to show only items relevant to this station
- Station types: Grill, Fryer, Cold Prep, Assembly, Beverage

**Step 2: Order Display Board**
- Large, readable cards on dark background (high contrast)
- Each card shows:
  - Order number (large, bold)
  - Table number
  - Item name and quantity
  - Modifications/special instructions (highlighted in yellow)
  - Allergen warnings (RED banner)
  - Time since order placed (with color coding)
  - Order type icon (dine-in, takeaway, delivery)

**Step 3: Color-Coded Priority System**
- ⚪ **White (0-5 min):** Just received, queue position shown
- 🟢 **Green (5-10 min):** In progress, normal pace
- 🟡 **Yellow (10-15 min):** Approaching target time, speed up
- 🔴 **Red (15+ min):** Overdue, urgent attention required
- Configurable time thresholds per item category

**Step 4: Order Actions**
- **Start:** Tap to begin cooking (changes status to "Preparing")
- **Bump/Complete:** Swipe right to mark item done (moves to "Ready")
- **Recall:** Bring back a bumped item if needed
- **86 Item:** Mark ingredient/item as unavailable (notifies all stations + cashier)
- **Priority Override:** Manual priority boost for VIP/rush orders

**Step 5: Recipe Quick Reference**
- Long-press on any item to see recipe card popup
- Shows: ingredients, portions, prep steps, plating instructions
- Linked to SOP documents (e.g., DMTC cooking instructions)
- Photo reference for plating

**Step 6: Ingredient Alerts**
- Real-time stock level indicators for key ingredients
- Alert when ingredient drops below safety stock
- Estimated remaining portions based on current stock
- Automatic menu item disable when critical ingredients depleted

**Step 7: Multi-Station Coordination**
- Course management: hold items until all courses for a table are ready
- Cross-station communication: "Grill done, waiting on Fryer for Table 5"
- Expo/assembly view: sees all items for a table, coordinates plating
- Sound alerts: different tones for new orders, reminders, urgents

**Step 8: Kitchen Analytics (Side Panel)**
- Average ticket time today
- Items completed this shift
- Current queue depth
- Performance vs. target metrics

---

## 6. User Journey 5 — Back Office Administration

### Flow Overview (Complex — Multiple Sub-Modules)
```
Login → Dashboard → [Module Selection] → Manage → Report → Optimize
```

### Dashboard Home
- **Today's Snapshot:** Revenue, orders, customers, avg ticket size
- **Real-Time Charts:** Sales by hour, category breakdown
- **Alerts Panel:** Low stock, pending approvals, system notifications
- **Quick Actions:** Create order, add menu item, generate report
- **Multi-Merchant Switcher:** Toggle between merchants/events (top nav)

### Sub-Module Access
Navigation sidebar with modules:
1. 📊 Dashboard & Analytics
2. 🍽️ Menu Management
3. 📦 Inventory & Stock
4. 💰 Financial & Accounting
5. 👥 Staff & Operations
6. 🏪 Merchant & Event Management
7. 📢 Marketing & CRM
8. 🔒 Settings & Permissions

*(Each module is detailed in the functional requirements document: 03-functional-requirements.md)*

---

## 7. Cross-Journey Interactions

### Order Lifecycle Across Journeys
```
Customer places order (QR/Staff)
  → Cashier receives notification
  → Kitchen receives order on KDS
  → Cook starts preparing
  → Cook marks complete
  → Staff notified to serve
  → Customer sees "Ready" status
  → Staff serves and marks "Served"
  → Customer requests bill
  → Cashier generates and processes payment
  → Back office records transaction
  → Inventory auto-deducted
  → Analytics updated in real-time
```

### Real-Time Data Flow
All journeys share the same Firestore database with real-time listeners:
- Order status changes propagate instantly to all screens
- Stock levels update across all stations simultaneously
- Revenue figures reflect immediately on all dashboards
- Table status synchronized across floor staff and cashier

---

## 8. Accessibility & Responsiveness Requirements

### Customer Menu
- Mobile-first (375px baseline)
- Touch-optimized (min 44px tap targets)
- Fast load (<3 seconds on 3G)
- Works without JavaScript for basic menu viewing (SSR)
- High contrast mode option
- Font size adjustment

### Staff & Cashier Apps
- Responsive: works on phone, tablet, laptop
- Landscape orientation support for tablets
- Large touch targets for fast-paced environments
- High contrast for various lighting conditions
- Keyboard shortcuts for power users

### Kitchen Display
- Optimized for large screens (32"+)
- High contrast, large fonts
- Auto-brightness adjustment
- Touch and keyboard/bumper bar support
- Auto-rotate orders to prevent burn-in

### Back Office
- Desktop-first (1024px minimum)
- Responsive down to tablet
- Keyboard-navigable
- Screen reader compatible
- Print-optimized for reports

---

**Next Document:** `03-functional-requirements.md` — Detailed feature specifications with acceptance criteria per module.
