# POS Platform — Functional Requirements (Part 2)
## Modules: Accounting, Operations, Analytics, Marketing, Permissions

**Project:** Don't Miss This Saturday POS Platform  
**Version:** 1.0 | **Date:** March 2026

---

## Module 5: Financial & Accounting Management

### 5.1 Chart of Accounts

**FR-ACC-001: Account Structure**
- Pre-configured chart of accounts for restaurant industry
- Account types: Assets, Liabilities, Equity, Revenue, Expenses
- Sub-accounts for granular tracking (e.g., Revenue > Food > Signature Dishes)
- Custom account creation with validation rules
- Acceptance Criteria:
  - Default chart of accounts auto-created on merchant registration
  - Custom accounts follow proper accounting hierarchy
  - Account codes follow standard numbering convention

**FR-ACC-002: General Ledger**
- Double-entry bookkeeping for all transactions
- Auto-generated journal entries from POS transactions:
  - Sale: Debit Cash/Receivable, Credit Revenue
  - COGS: Debit Cost of Goods Sold, Credit Inventory
  - Expense: Debit Expense, Credit Cash/Payable
- Manual journal entries with approval workflow
- Acceptance Criteria:
  - Every POS transaction creates corresponding journal entry
  - Trial balance always balances (debits = credits)
  - Journal entries immutable after period close (reversing entries only)

### 5.2 Revenue Management

**FR-ACC-003: Revenue Tracking**
- Revenue by: category, menu item, time period, merchant, payment method
- Gross revenue, discounts, net revenue, taxes, service charges breakdown
- Revenue recognition at point of sale (cash basis)
- Multi-merchant revenue allocation
- Acceptance Criteria:
  - Revenue reconciles with payment records to the satang
  - Revenue by merchant matches settlement calculations
  - Daily revenue summary auto-generated at midnight

**FR-ACC-004: Revenue Sharing & Commission**
- Configurable revenue sharing models:
  - Flat commission rate per merchant (e.g., 10% platform fee)
  - Percentage split (e.g., 60:40 between partners)
  - Fixed booth fee per event + variable commission
  - Tiered rates based on volume
- Automated settlement calculations: daily, weekly, or monthly
- Settlement report generation with detailed breakdown
- Acceptance Criteria:
  - Commission calculated accurately per configured model
  - Settlement reports show: gross sales, commission, net payable
  - Historical settlement data retained for dispute resolution

### 5.3 Cost Management

**FR-ACC-005: Cost of Goods Sold (COGS)**
- Auto-COGS calculation from recipe ingredients × ingredient cost
- COGS by menu item, category, time period
- Cost method: Weighted Average (default), FIFO optional
- Theoretical vs actual food cost comparison
- Acceptance Criteria:
  - COGS auto-calculated on every sale based on current ingredient costs
  - Food cost percentage displayed per item and overall
  - Variance between theoretical and actual flagged when > 5%

**FR-ACC-006: Expense Management**
- Expense categories: rent, utilities, payroll, supplies, marketing, maintenance
- Expense entry: amount, date, category, vendor, receipt photo upload
- Recurring expense auto-entry (e.g., monthly rent)
- Expense approval workflow for amounts exceeding threshold
- Acceptance Criteria:
  - All expenses require category and receipt attachment
  - Recurring expenses auto-created on schedule
  - Expense reports filterable by category, date, vendor

### 5.4 Financial Reporting

**FR-ACC-007: Profit & Loss Statement**
- Real-time P&L with configurable periods (daily, weekly, monthly, yearly)
- Detailed breakdown: revenue streams, COGS, gross profit, operating expenses, net profit
- Comparison: period vs previous period, actual vs budget
- P&L per merchant, per event, per location
- Acceptance Criteria:
  - P&L generated within 5 seconds for any period
  - Comparison percentages and variances auto-calculated
  - Export as PDF with professional formatting

**FR-ACC-008: Balance Sheet**
- Assets: cash, inventory, equipment, receivables
- Liabilities: payables, deposits, accrued expenses
- Equity: owner's investment, retained earnings
- Auto-generated from general ledger balances
- Acceptance Criteria:
  - Balance sheet balances (Assets = Liabilities + Equity)
  - Updates reflect latest transactions
  - Historical balance sheets retrievable for any past date

**FR-ACC-009: Cash Flow Statement**
- Operating activities: cash from sales, payments to suppliers
- Investing activities: equipment purchases
- Financing activities: owner investments, withdrawals
- Daily cash position tracking
- Acceptance Criteria:
  - Cash flow reconciles with actual cash and bank balances
  - Forecasted cash flow for next 30/60/90 days
  - Alerts when projected cash position drops below threshold

**FR-ACC-010: Tax Reporting**
- VAT 7% tracking: input tax vs output tax
- VAT report for monthly filing (PP30 format for Thailand)
- Withholding tax tracking for supplier payments
- Tax calendar with filing deadline reminders
- Acceptance Criteria:
  - VAT report matches Revenue Department requirements
  - Tax filing reminders sent 7 days before deadline
  - Historical tax reports archived for 5 years

### 5.5 Budget & Forecasting

**FR-ACC-011: Budget Management**
- Create budgets by account, department, merchant, time period
- Budget vs actual comparison with variance analysis
- Budget alerts when spending exceeds threshold (80%, 90%, 100%)
- Rolling forecast with adjustable assumptions
- Acceptance Criteria:
  - Budget alerts fire automatically when thresholds exceeded
  - Variance analysis shows both amount and percentage
  - Budget can be revised with version tracking

---

## Module 6: Staff & Operations Management

### 6.1 Employee Management

**FR-OPS-001: Staff Profiles**
- Employee database: name, photo, contact, emergency contact, role, hire date
- Document management: ID card, tax forms, certifications, contracts
- Employment status: active, on-leave, terminated
- Multiple role assignment (e.g., can be both waiter and cashier)
- Acceptance Criteria:
  - Staff profile accessible by authorized managers
  - Document expiry alerts for certifications
  - Active staff count displayed on operations dashboard

**FR-OPS-002: Shift Scheduling**
- Visual calendar for shift creation and assignment
- Shift types: morning, afternoon, evening, full-day, custom
- Shift templates for recurring schedules
- Staff availability management
- Shift swap requests between employees (with manager approval)
- Overtime tracking with configurable rules
- Acceptance Criteria:
  - Schedule viewable by all staff (own schedule only for non-managers)
  - Shift conflicts auto-detected and flagged
  - Overtime calculated automatically based on Thai labor law

**FR-OPS-003: Time & Attendance**
- Clock-in / clock-out via POS app (PIN + optional selfie)
- Late arrival and early departure tracking
- Break time management
- Timesheet summary per pay period
- Acceptance Criteria:
  - Clock-in/out timestamps accurate to the minute
  - Late arrivals flagged automatically based on shift start time
  - Timesheet exportable for payroll processing

### 6.2 Table & Floor Management

**FR-OPS-004: Floor Plan Editor**
- Visual drag-and-drop floor plan builder
- Table shapes: round, square, rectangle, custom
- Table capacity and attributes (indoor, outdoor, bar, VIP)
- Multiple floor plan layouts (different events/configurations)
- Acceptance Criteria:
  - Floor plan renders on all device sizes
  - Table properties editable without rebuilding layout
  - Multiple layouts saveable and switchable per event

**FR-OPS-005: Table Status Management**
- Real-time table status on floor plan:
  - Available (green), Occupied (yellow), Reserved (blue), Cleaning (grey), Blocked (red)
- Auto-update based on order activity
- Time at table tracking (for turnover management)
- Table merge/unmerge for group seating
- Acceptance Criteria:
  - Status changes reflected within 2 seconds across all devices
  - Occupancy time visible on hover/tap
  - Table turnover rate calculated in analytics

**FR-OPS-006: Reservation System**
- Online reservation form (embeddable on website)
- Calendar view with time slot availability
- Customer details: name, phone, party size, special requests
- Confirmation SMS/email to customer
- No-show tracking
- Waitlist management with estimated wait time
- Acceptance Criteria:
  - Double-booking prevented by system validation
  - Reminder sent to customer 2 hours before reservation
  - No-show customers flagged in CRM

### 6.3 Quality & Compliance

**FR-OPS-007: SOP Integration**
- Upload and link SOPs to menu items and processes
- SOP version control with approval workflow
- Staff acknowledgement tracking (read and understood)
- Quick SOP access from any screen (contextual)
- Acceptance Criteria:
  - SOPs accessible from KDS when viewing recipe
  - Staff sign-off recorded with timestamp
  - SOP update notifications sent to relevant staff

**FR-OPS-008: Hygiene & Safety Checklists**
- Daily opening/closing checklists
- Temperature logging for refrigeration units
- Cleaning schedule management
- Incident reporting with photo evidence
- Acceptance Criteria:
  - Checklists must be completed before shift starts (configurable)
  - Overdue checklist items escalated to manager
  - Compliance report generated monthly

---

## Module 7: Business Intelligence & Analytics

### 7.1 Dashboards

**FR-BI-001: Real-Time Sales Dashboard**
- Today's metrics: revenue, orders, avg ticket size, customer count
- Hourly sales chart with trend line
- Category breakdown pie chart
- Payment method distribution
- Comparison vs yesterday, last week, target
- Acceptance Criteria:
  - Dashboard loads within 3 seconds
  - Data updates in real-time (< 5 second delay)
  - All charts interactive with drill-down capability

**FR-BI-002: Product Performance Analytics**
- Best sellers and slow movers ranking
- ABC analysis: categorize items by revenue contribution
  - A items (top 80% revenue), B items (next 15%), C items (bottom 5%)
- Menu engineering matrix: Popularity vs Profitability
  - Stars (high popularity, high profit)
  - Plowhorses (high popularity, low profit)
  - Puzzles (low popularity, high profit)
  - Dogs (low popularity, low profit)
- Acceptance Criteria:
  - Rankings update daily (configurable)
  - Matrix visualization with color-coded quadrants
  - Actionable recommendations per quadrant

**FR-BI-003: Customer Analytics**
- New vs returning customer ratio
- Customer frequency analysis
- Average spend per customer segment
- RFM Analysis (Recency, Frequency, Monetary value)
  - Champions, Loyal, At Risk, Lost segments
- Customer lifetime value estimation
- Acceptance Criteria:
  - Customer identification via phone/email from payment or QR registration
  - RFM segments auto-calculated weekly
  - Segment-specific marketing actions suggested

**FR-BI-004: Operational Analytics**
- Average kitchen ticket time by item and overall
- Peak hours identification with staffing recommendations
- Table turnover rate and average dining duration
- Staff performance metrics (orders handled, revenue generated, ratings)
- Waste percentage trends
- Acceptance Criteria:
  - Metrics calculated from actual timestamps in order lifecycle
  - Staffing recommendations based on historical patterns
  - Performance rankings fair and transparent

### 7.2 Reports

**FR-BI-005: Report Builder**
- Pre-built report templates: daily summary, weekly P&L, monthly review
- Custom report builder with drag-and-drop fields
- Filters: date range, merchant, location, category, staff
- Grouping and subtotals
- Chart types: bar, line, pie, table, heatmap
- Acceptance Criteria:
  - Custom reports saveable as templates
  - Reports exportable as PDF, CSV, Excel
  - Scheduled report delivery via email (daily, weekly, monthly)

**FR-BI-006: Automated Insights**
- AI-generated daily summary: "Revenue up 15% vs last Saturday"
- Anomaly detection: "Unusual spike in water sales — check if beer is running low"
- Trend alerts: "Food cost trending upward for 3 consecutive weeks"
- Recommendation engine: "Consider promoting Ebi Roll — high margin, low volume"
- Acceptance Criteria:
  - Insights generated daily at configurable time
  - Insights delivered via in-app notification and email
  - False positive rate below 20%

---

## Module 8: Marketing & CRM

**FR-MKT-001: Customer Database**
- Customer profiles: name, phone, email, preferences, order history
- Auto-create profiles from QR ordering (optional registration)
- Customer tagging and segmentation
- Merge duplicate customer records
- Acceptance Criteria:
  - Customer profile shows complete order history
  - Duplicate detection based on phone/email
  - PDPA consent management for data collection

**FR-MKT-002: Loyalty Program**
- Points system: earn points per spend (configurable ratio)
- Tier system: Bronze, Silver, Gold, Platinum (configurable)
- Reward redemption: free items, discounts, exclusive access
- Points expiry rules (configurable)
- Membership card: digital QR code in customer profile
- Acceptance Criteria:
  - Points auto-awarded on payment completion
  - Tier upgrade/downgrade based on rolling period criteria
  - Redemption deducted from points balance instantly

**FR-MKT-003: Promotion Management**
- Promotion types:
  - Percentage discount (10% off entire bill)
  - Buy-one-get-one (BOGO)
  - Happy hour pricing (time-based)
  - Minimum spend rewards (spend 500, get 50 off)
  - First-time customer offer
  - Referral rewards
- Promo code generation (single-use, multi-use, expiry date)
- Promotion performance tracking (redemptions, revenue impact)
- Acceptance Criteria:
  - Promotions auto-applied or require code entry (configurable)
  - Cannot stack conflicting promotions (system enforces rules)
  - ROI per promotion campaign trackable

**FR-MKT-004: Automated Campaigns**
- Trigger-based campaigns:
  - Welcome series for new customers
  - Win-back for customers inactive > 30 days
  - Birthday/anniversary offers
  - Post-visit thank you with feedback request
- Channels: email, SMS, LINE (Thailand-specific)
- Template editor with variables (customer name, last order, etc.)
- Acceptance Criteria:
  - Campaigns fire based on configured triggers
  - Unsubscribe/opt-out handling per PDPA
  - Campaign performance: open rate, click rate, conversion rate

---

## Module 9: Settings & Permission Management

**FR-PERM-001: Role-Based Access Control (RBAC)**
- Pre-defined roles:
  - **Super Admin:** Full access to everything
  - **Merchant Owner:** Full access to own merchant
  - **Manager:** Operations, reports, staff management
  - **Cashier:** Orders, payments, basic stock view
  - **Kitchen Staff:** KDS only
  - **Floor Staff:** Order taking, table management
  - **Accountant:** Financial reports and accounting module
  - **Marketing:** CRM and marketing module
- Custom role creation with granular permission selection
- Acceptance Criteria:
  - Users see only modules/features allowed by their role
  - Permission changes take effect immediately (no re-login needed)
  - Audit log of all permission changes

**FR-PERM-002: Permission Granularity**
- Permissions organized by module and action:
  - Menu: view, create, edit, delete, publish
  - Orders: view, create, modify, cancel, refund
  - Payments: process, void, refund, view reports
  - Inventory: view, adjust, purchase, receive, count
  - Accounting: view reports, create entries, close period, approve
  - Staff: view, create, schedule, approve timesheets
  - Analytics: view own, view all, export, configure
  - Settings: view, modify, manage users
- Acceptance Criteria:
  - Each permission independently toggleable
  - Permission inheritance from role (can be overridden per user)
  - Unauthorized access attempts logged

**FR-PERM-003: Multi-Merchant Access**
- Users can be assigned to multiple merchants with different roles
- Merchant switcher in navigation (quick context switch)
- Data isolation: users only see data for assigned merchants
- Cross-merchant view for Super Admin and platform managers
- Acceptance Criteria:
  - Switching merchants refreshes all data without page reload
  - No data leakage between merchants
  - Activity logs show which merchant context was active

**FR-PERM-004: Security Settings**
- Password policy: minimum length, complexity, expiry
- Two-factor authentication (2FA) via SMS or authenticator app
- Session management: auto-logout after inactivity, concurrent session limits
- IP allowlisting for admin access (optional)
- Acceptance Criteria:
  - 2FA enforceable at role level (mandatory for admins)
  - Session timeout configurable (default: 8 hours for POS, 1 hour for admin)
  - Failed login attempts locked after 5 tries

---

## Module 10: Multi-Merchant & Event Management

**FR-EVT-001: Merchant Registration & Onboarding**
- Self-service registration with approval workflow
- Business details: name, type, tax ID, bank account, contact
- Document upload: business license, food safety certificate
- Onboarding wizard: set up menu, configure settings, assign staff
- Acceptance Criteria:
  - Registration form validates all required fields
  - Admin notified of new applications within 1 minute
  - Onboarding completion tracked with progress indicator

**FR-EVT-002: Event Creation & Management**
- Event details: name, date range, location, description
- Merchant invitation and assignment
- Shared resources: tables, equipment, utilities
- Event-specific menu compilation (items from multiple merchants)
- Event-specific pricing and promotions
- Acceptance Criteria:
  - Multiple merchants can participate in single event
  - Customer sees unified menu from all event merchants
  - Orders routed to correct merchant's kitchen/bar

**FR-EVT-003: Revenue Settlement**
- Automated revenue calculation per merchant per event
- Commission/fee deduction per configured model
- Settlement report with line-item detail
- Payment processing to merchant bank accounts
- Dispute management workflow
- Acceptance Criteria:
  - Settlement calculations match manual verification
  - Reports available within 24 hours of event close
  - Dispute resolution tracked to completion

**FR-EVT-004: Cross-Merchant Analytics**
- Event performance overview: total revenue, foot traffic, avg spend
- Merchant comparison: revenue ranking, customer satisfaction
- Popular items across all merchants
- Customer flow analysis between merchants
- Acceptance Criteria:
  - Analytics available to event organizer (Super Admin level)
  - Individual merchants see only their own detailed data
  - Event summary report auto-generated at event close

---

## Non-Functional Requirements

**NFR-001: Performance**
- Page load time: < 3 seconds on 4G connection
- API response time: < 500ms for 95th percentile
- Real-time updates: < 2 seconds propagation
- Support 100 concurrent users per merchant

**NFR-002: Availability**
- 99.5% uptime SLA
- Graceful degradation: offline mode for critical functions
- Auto-recovery from Firebase service disruptions

**NFR-003: Security**
- All data encrypted in transit (TLS 1.3) and at rest
- PDPA (Thailand) compliance for customer data
- PCI DSS compliance for payment data
- Regular security scanning and penetration testing

**NFR-004: Scalability**
- Support 1-1000 merchants without architecture changes
- Horizontal scaling via Firebase auto-scaling
- Database sharding strategy for high-volume merchants

**NFR-005: Usability**
- Staff training time: < 2 hours for basic operations
- Customer ordering: < 30 seconds to understand interface
- Accessibility: WCAG 2.1 Level AA compliance
- Multi-language: Thai (primary), English (secondary)

**NFR-006: Maintainability**
- Modular architecture for independent module updates
- Comprehensive error logging and monitoring
- Feature flags for gradual rollout
- Automated testing: > 80% code coverage

---

**Next:** `04-technical-architecture.md` — Complete technical design and implementation guide
