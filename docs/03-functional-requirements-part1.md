# POS Platform — Functional Requirements (Part 1)
## Modules: Menu, Inventory, Orders, Payments

**Project:** Don't Miss This Saturday POS Platform  
**Version:** 1.0 | **Date:** March 2026

---

## Module 1: Menu Management

### 1.1 Menu Structure

**FR-MENU-001: Category Management**
- Create, edit, delete, reorder menu categories
- Support nested subcategories (max 2 levels)
- Category image upload (auto-compressed to WebP)
- Category availability toggle (active/inactive)
- Category scheduling (available only during specific hours/days)
- Acceptance Criteria:
  - Admin can create category with name, description, image, sort order
  - Categories display in configured sort order on customer menu
  - Inactive categories hidden from customer-facing interfaces

**FR-MENU-002: Menu Item Management**
- Create, edit, delete menu items with:
  - Name (Thai + English)
  - Description (Thai + English)
  - Price (THB, supports decimal)
  - Cost price (for margin calculation)
  - Multiple photos (up to 5, drag to reorder)
  - Prep time estimate (minutes)
  - Category assignment
  - Dietary tags: spicy level, vegetarian, vegan, gluten-free, contains alcohol
  - Allergen flags: nuts, dairy, shellfish, eggs, soy, wheat
  - SKU / internal code
  - Barcode (auto-generated or manual)
- Acceptance Criteria:
  - Item creation form validates all required fields
  - Photos auto-resized to max 1200px, converted to WebP
  - Price changes logged with timestamp and user
  - Margin percentage auto-calculated from selling price and cost price

**FR-MENU-003: Modifiers & Add-ons**
- Create modifier groups (e.g., "Size", "Spice Level", "Add-ons")
- Each modifier option has: name, price adjustment (+/-), availability
- Modifier groups can be:
  - Required or optional
  - Single-select or multi-select
  - Min/max selection limits
- Assign modifier groups to menu items or categories
- Acceptance Criteria:
  - Required modifiers must be selected before adding item to cart
  - Price adjustments correctly reflected in cart total
  - Modifier availability synced with inventory

**FR-MENU-004: Combo / Bundle Management**
- Create combo deals with multiple items at bundled price
- Configurable: fixed items or choose-from-list options
- Bundle discount: fixed price, percentage discount, or free item
- Time-based availability for combos
- Acceptance Criteria:
  - Combo price correctly calculated with all modifiers
  - Individual items in combo deduct from respective inventory
  - Combos display as special cards on customer menu

**FR-MENU-005: Recipe & Ingredient Mapping**
- Link menu items to ingredient recipes
- Define ingredient quantities per serving
- Support unit conversion (kg to g, L to ml, etc.)
- Auto-calculate food cost per serving from ingredient prices
- Acceptance Criteria:
  - When menu item is sold, all mapped ingredients auto-deducted
  - Food cost updates automatically when ingredient prices change
  - Recipe viewer shows ingredient list with quantities and costs

**FR-MENU-006: Menu Scheduling & Availability**
- Set availability windows per item (breakfast/lunch/dinner)
- Seasonal items with start/end dates
- Auto-disable items when key ingredients out of stock (linked to FR-INV)
- Manual override: 86 (sold out) toggle with one tap
- Acceptance Criteria:
  - Items outside availability window hidden from customer menu
  - 86'd items show "Sold Out" badge, not selectable
  - Scheduled items auto-enable/disable at configured times

**FR-MENU-007: Menu Analytics Integration**
- Track per-item: orders count, revenue, profit margin, trend
- Menu engineering matrix (popularity vs profitability)
- Star ratings from customer feedback
- Acceptance Criteria:
  - Analytics data updates in real-time after each sale
  - Menu engineering report accessible from back office
  - Export menu performance data as CSV/PDF

---

## Module 2: Inventory & Stock Management

### 2.1 Inventory Tracking

**FR-INV-001: Ingredient/Product Database**
- Create inventory items with:
  - Name, SKU, barcode
  - Category (raw ingredient, prepared item, packaging, consumable)
  - Unit of measure (kg, g, L, ml, pcs, bottle, can, pack)
  - Cost per unit (with supplier link)
  - Minimum stock level (safety stock)
  - Reorder point and reorder quantity
  - Storage location
  - Shelf life / expiry tracking
  - Multiple supplier assignment
- Acceptance Criteria:
  - All inventory items searchable by name, SKU, barcode
  - Cost per unit supports manual entry and auto-update from PO
  - Unit conversion correctly handles all measurements

**FR-INV-002: Real-Time Stock Tracking**
- Current stock level displayed in dashboard
- Auto-deduction on order confirmation (based on recipe mapping)
- Manual stock adjustment with reason codes (waste, damage, theft, sampling, spillage)
- Stock movement history (audit trail)
- Multi-location stock tracking (warehouse, bar, kitchen)
- Acceptance Criteria:
  - Stock updates within 2 seconds of order confirmation
  - All adjustments require reason code and optional notes
  - Full audit trail viewable per item showing who/when/why

**FR-INV-003: Purchase Order Management**
- Create POs to suppliers with line items and quantities
- PO approval workflow (configurable: auto-approve under threshold)
- PO status tracking: Draft → Sent → Partially Received → Fully Received
- Goods receiving with quantity check and quality notes
- Auto-update stock levels on goods receipt
- Price variance tracking (PO price vs actual invoice)
- Acceptance Criteria:
  - PO auto-generates from reorder suggestions
  - Receiving allows partial quantity entry
  - Stock levels increase immediately upon receiving confirmation

**FR-INV-004: Low Stock Alerts & Auto-Reorder**
- Configurable alert thresholds per item
- Alert channels: in-app notification, email, SMS
- Auto-generate reorder suggestion when below reorder point
- Smart suggestions based on sales velocity and lead time
- Acceptance Criteria:
  - Alerts fire within 1 minute of stock dropping below threshold
  - Reorder suggestion shows recommended quantity based on avg daily usage
  - Alert history viewable in notification center

**FR-INV-005: Stock Take / Physical Count**
- Create stock take sessions (full or partial)
- Mobile-friendly counting interface (scan barcode + enter quantity)
- Variance report: system count vs physical count
- Approval workflow for adjustments
- Scheduled stock takes with reminders
- Acceptance Criteria:
  - Stock take can be paused and resumed
  - Variance report highlights items exceeding tolerance threshold
  - Approved adjustments auto-update stock and create journal entries

**FR-INV-006: Waste Tracking**
- Record waste with: item, quantity, reason, responsible person, timestamp
- Waste categories: spoilage, over-production, damage, expiry, customer return
- Waste cost auto-calculated from item cost
- Waste reports with trend analysis
- Acceptance Criteria:
  - Waste entry requires reason selection and optional photo
  - Waste dashboard shows daily/weekly/monthly trends
  - Cost of waste included in P&L report

**FR-INV-007: Supplier Management**
- Supplier database: name, contact, address, payment terms, tax ID
- Supplier performance tracking: delivery reliability, quality, pricing
- Supplier price lists with effective dates
- Multi-supplier comparison for same ingredient
- Acceptance Criteria:
  - At least 1 supplier assigned to each inventory item
  - Supplier price history viewable for negotiation reference
  - Overdue supplier payments flagged in accounts payable

**FR-INV-008: Batch & Expiry Management**
- Track batch/lot numbers for received goods
- Expiry date recording per batch
- FEFO (First Expire, First Out) enforcement
- Expiry alerts at configurable days before expiration
- Acceptance Criteria:
  - Expiring items highlighted in red on inventory dashboard
  - FEFO order suggested when picking items for prep
  - Expired items auto-flagged for review (not auto-discarded)

---

## Module 3: Order Management

### 3.1 Order Processing

**FR-ORD-001: Order Creation — Customer QR**
- Customer scans QR code to access menu (no login required)
- Table ID auto-detected from QR code URL
- Cart persisted in localStorage + Firestore for session recovery
- Order submission creates document in Firestore `orders` collection
- Order confirmation with estimated preparation time
- Acceptance Criteria:
  - QR code correctly maps to merchant and table
  - Cart survives page refresh and browser close (within session)
  - Order appears on KDS within 3 seconds of submission

**FR-ORD-002: Order Creation — Staff POS**
- Staff can create orders on behalf of customers
- Quick item entry with favorites and recent orders
- Walk-in order support (no table assignment required)
- Takeaway and delivery order types
- Acceptance Criteria:
  - Staff order appears identical to customer order in system
  - Order type (dine-in/takeaway/delivery) correctly tagged
  - Staff ID recorded as order creator for accountability

**FR-ORD-003: Order Modification**
- Add items to existing open order
- Remove items (before kitchen starts preparation)
- Modify quantities and modifiers
- Modification reason required for audit trail
- Manager approval required for modifications after kitchen acknowledgement
- Acceptance Criteria:
  - Modification reflected on KDS in real-time
  - Removed items marked as cancelled (not deleted) for reporting
  - Inventory adjustment reversed for cancelled items

**FR-ORD-004: Order Status Lifecycle**
- Status flow: `PLACED` → `CONFIRMED` → `PREPARING` → `READY` → `SERVED` → `COMPLETED`
- Additional statuses: `CANCELLED`, `REFUNDED`, `ON_HOLD`
- Status changes trigger real-time updates to all stakeholders
- Timestamp recorded for each status change
- Acceptance Criteria:
  - Customer sees live status update within 2 seconds
  - KDS updates instantly when order confirmed
  - Completed orders move to history after configurable time

**FR-ORD-005: Order Routing**
- Auto-route order items to appropriate kitchen stations based on category
- Split orders: food items to kitchen, drinks to bar
- Configurable routing rules per menu category
- Cross-station coordination for multi-item orders
- Acceptance Criteria:
  - Each station only sees items assigned to them
  - Expo/assembly station sees full order for table coordination
  - Routing rules configurable by admin without code changes

**FR-ORD-006: Order History & Search**
- Searchable order history with filters: date range, status, table, customer, staff
- Order detail view with full timeline of status changes
- Reorder functionality for repeat customers
- Export order data as CSV/Excel
- Acceptance Criteria:
  - Search returns results within 2 seconds
  - Order history retained for minimum 2 years
  - Export includes all order details including modifications

---

## Module 4: Payment Processing

### 4.1 Payment Methods

**FR-PAY-001: Cash Payment**
- Enter amount received, auto-calculate change
- Cash drawer tracking (opening float, sales, drops, closing count)
- Multi-denomination breakdown for cash count
- Acceptance Criteria:
  - Change calculation accurate to satang
  - Cash drawer balance tracked per shift
  - Variance report generated at shift close

**FR-PAY-002: PromptPay QR Payment**
- Generate PromptPay QR code with exact amount
- Display QR on screen for customer to scan
- Manual confirmation by cashier (auto-verify if API available)
- Support both phone number and national ID formats
- Acceptance Criteria:
  - QR code generated within 1 second
  - Correct amount encoded in QR
  - Payment recorded with reference number

**FR-PAY-003: Credit/Debit Card Payment**
- Integration with payment terminal (Omise, 2C2P, or Stripe)
- Support for Visa, Mastercard, JCB, UnionPay
- Contactless payment support (NFC)
- Acceptance Criteria:
  - Card payment processed within 10 seconds
  - Transaction reference stored with order
  - Failed payment handling with retry option

**FR-PAY-004: Bill Splitting**
- Split equally by number of people
- Split by selected items per person
- Custom amount split
- Mixed payment methods across split bills
- Acceptance Criteria:
  - Total of split amounts equals original bill total
  - Each split generates separate payment record
  - Partial payment support (pay remaining later)

**FR-PAY-005: Discount & Promotions**
- Percentage discount (e.g., 10% off)
- Fixed amount discount (e.g., 50 THB off)
- Promo code entry with validation
- Automatic promotions (happy hour, loyalty rewards)
- Discount approval: configurable thresholds requiring manager PIN
- Acceptance Criteria:
  - Discount correctly applied to bill total
  - Discount reason and approver recorded
  - Discounts reported separately in financial reports

**FR-PAY-006: Void & Refund**
- Void: cancel payment before end of day (reverses transaction)
- Refund: process after day close (creates negative transaction)
- Require manager approval with PIN
- Reason code mandatory
- Inventory adjustment on void/refund (configurable)
- Acceptance Criteria:
  - Voided transactions excluded from revenue reports
  - Refunds tracked separately in financial reports
  - Full audit trail for all voids and refunds

**FR-PAY-007: Receipt Generation**
- Digital receipt (email/SMS/LINE)
- Thermal printer support (ESC/POS protocol)
- Customizable receipt template: logo, footer text, social media handles
- Abbreviated receipt for kitchen (order slip)
- Acceptance Criteria:
  - Receipt includes: items, prices, discounts, tax, total, payment method
  - Receipt generated within 2 seconds
  - Tax invoice format compliant with Thai Revenue Department

**FR-PAY-008: Service Charge & Tax**
- Configurable service charge percentage (default 0% for event model)
- VAT calculation: inclusive or exclusive (configurable)
- VAT 7% for Thailand
- Tax-exempt item support
- Acceptance Criteria:
  - Tax calculated correctly per Thai tax law
  - Tax breakdown visible on receipt
  - Tax report generated for monthly filing

---

**Next:** `03-functional-requirements-part2.md` — Accounting, Operations, Analytics, Marketing, Permissions modules
