# POS Platform — Database Schema (Firestore)

**Project:** Don't Miss This Saturday POS Platform  
**Version:** 1.0 | **Date:** March 2026

---

## Collection: `organizations`

```typescript
type Organization = {
  id: string;                          // Auto-generated
  name: string;                        // "Don't Miss This Saturday"
  slug: string;                        // "dontmissthesaturday"
  logo: string;                        // Storage URL
  plan: 'free' | 'starter' | 'pro' | 'enterprise';
  settings: {
    currency: string;                  // "THB"
    timezone: string;                  // "Asia/Bangkok"
    language: string;                  // "th"
    taxRate: number;                   // 7 (percent)
    taxInclusive: boolean;             // true
    serviceChargeRate: number;         // 0 (percent)
    defaultPaymentMethods: string[];   // ["cash", "promptpay"]
  };
  subscription: {
    status: 'active' | 'trial' | 'expired' | 'cancelled';
    startDate: Timestamp;
    endDate: Timestamp;
  };
  owner: {
    userId: string;
    name: string;
    email: string;
    phone: string;
  };
  createdAt: Timestamp;
  updatedAt: Timestamp;
};
```

---

## Subcollection: `organizations/{orgId}/merchants`

```typescript
type Merchant = {
  id: string;
  organizationId: string;
  name: string;                        // "dont miss" or "San Made"
  slug: string;
  type: 'restaurant' | 'bar' | 'cafe' | 'food_truck' | 'popup';
  logo: string;
  coverImage: string;
  description: string;
  contact: {
    phone: string;
    email: string;
    address: string;
    socialMedia: {
      instagram: string;
      facebook: string;
      line: string;
    };
  };
  businessInfo: {
    taxId: string;
    businessLicense: string;           // Storage URL
    bankAccount: {
      bankName: string;
      accountNumber: string;
      accountName: string;
    };
  };
  operatingHours: {
    [day: string]: {                   // "monday", "saturday", etc.
      isOpen: boolean;
      openTime: string;                // "10:00"
      closeTime: string;               // "24:00"
    };
  };
  settings: {
    autoAcceptOrders: boolean;
    defaultPrepTime: number;           // minutes
    enableQrOrdering: boolean;
    enableReservations: boolean;
    enableDelivery: boolean;
    receiptTemplate: {
      header: string;
      footer: string;
      showLogo: boolean;
    };
  };
  status: 'active' | 'inactive' | 'pending_approval' | 'suspended';
  createdAt: Timestamp;
  updatedAt: Timestamp;
};
```

---

## Subcollection: `organizations/{orgId}/merchants/{merchantId}/menuCategories`

```typescript
type MenuCategory = {
  id: string;
  merchantId: string;
  name: {
    th: string;                        // "อาหารจานหลัก"
    en: string;                        // "Main Dishes"
  };
  description: {
    th: string;
    en: string;
  };
  image: string;
  icon: string;                        // Doodle icon name for customer UI
  sortOrder: number;
  parentCategoryId: string | null;     // For nested categories
  isActive: boolean;
  schedule: {
    type: 'always' | 'scheduled';
    windows: Array<{
      days: string[];                  // ["saturday"]
      startTime: string;               // "10:00"
      endTime: string;                 // "24:00"
    }>;
  };
  createdAt: Timestamp;
  updatedAt: Timestamp;
};
```

---

## Subcollection: `organizations/{orgId}/merchants/{merchantId}/menuItems`

```typescript
type MenuItem = {
  id: string;
  merchantId: string;
  categoryId: string;
  name: {
    th: string;                        // "Don't Miss This Chicken M"
    en: string;
  };
  description: {
    th: string;
    en: string;
  };
  price: number;                       // 189 (THB)
  costPrice: number;                   // 54.40 (THB)
  marginPercent: number;               // 71 (auto-calculated)
  photos: string[];                    // Storage URLs (max 5)
  sku: string;
  barcode: string;
  prepTime: number;                    // minutes
  sortOrder: number;
  tags: string[];                      // ["signature", "spicy", "popular"]
  dietary: {
    spicyLevel: 0 | 1 | 2 | 3;
    isVegetarian: boolean;
    isVegan: boolean;
    isGlutenFree: boolean;
    containsAlcohol: boolean;
  };
  allergens: string[];                 // ["shellfish", "eggs"]
  modifierGroupIds: string[];          // Reference to modifier groups
  recipe: {
    ingredients: Array<{
      inventoryItemId: string;
      inventoryItemName: string;       // Denormalized
      quantity: number;
      unit: string;
    }>;
    instructions: string;              // SOP reference
  };
  availability: {
    isActive: boolean;
    isSoldOut: boolean;                // Manual 86 toggle
    autoDisableOnStockout: boolean;
    schedule: {
      type: 'always' | 'scheduled';
      windows: Array<{
        days: string[];
        startTime: string;
        endTime: string;
      }>;
    };
    seasonalStart: Timestamp | null;
    seasonalEnd: Timestamp | null;
  };
  analytics: {                         // Denormalized counters
    totalOrders: number;
    totalRevenue: number;
    avgRating: number;
    ratingCount: number;
  };
  createdAt: Timestamp;
  updatedAt: Timestamp;
};
```

---

## Subcollection: `organizations/{orgId}/merchants/{merchantId}/modifierGroups`

```typescript
type ModifierGroup = {
  id: string;
  merchantId: string;
  name: {
    th: string;                        // "ขนาด"
    en: string;                        // "Size"
  };
  isRequired: boolean;
  selectionType: 'single' | 'multiple';
  minSelections: number;               // 0 for optional
  maxSelections: number;               // 1 for single-select
  options: Array<{
    id: string;
    name: { th: string; en: string };
    priceAdjustment: number;           // +40 or -10
    isDefault: boolean;
    isAvailable: boolean;
    sortOrder: number;
  }>;
  sortOrder: number;
  createdAt: Timestamp;
  updatedAt: Timestamp;
};
```

---

## Subcollection: `organizations/{orgId}/merchants/{merchantId}/inventory`

```typescript
type InventoryItem = {
  id: string;
  merchantId: string;
  name: string;                        // "เบียร์สิงห์ 490ml"
  sku: string;
  barcode: string;
  category: 'raw_ingredient' | 'prepared' | 'packaging' | 'consumable' | 'beverage';
  unit: string;                        // "กระป๋อง", "ขวด", "kg", "g", "L", "ml", "pcs"
  currentStock: number;                // Current quantity
  reservedStock: number;               // Reserved for pending orders
  availableStock: number;              // currentStock - reservedStock
  costPerUnit: number;                 // 55 THB
  costMethod: 'weighted_average' | 'fifo';
  minStock: number;                    // Safety stock level
  reorderPoint: number;               // Trigger reorder alert
  reorderQuantity: number;            // Suggested order quantity
  location: string;                    // "bar", "kitchen", "warehouse"
  suppliers: Array<{
    supplierId: string;
    supplierName: string;
    unitPrice: number;
    leadTimeDays: number;
    isPreferred: boolean;
  }>;
  expiryTracking: boolean;
  batches: Array<{
    batchId: string;
    quantity: number;
    costPerUnit: number;
    receivedDate: Timestamp;
    expiryDate: Timestamp | null;
    supplierPOId: string;
  }>;
  isActive: boolean;
  createdAt: Timestamp;
  updatedAt: Timestamp;
};
```

---

## Subcollection: `organizations/{orgId}/merchants/{merchantId}/stockMovements`

```typescript
type StockMovement = {
  id: string;
  inventoryItemId: string;
  inventoryItemName: string;           // Denormalized
  merchantId: string;
  type: 'IN' | 'OUT' | 'ADJUSTMENT' | 'TRANSFER' | 'WASTE';
  subType:
    | 'purchase_received'
    | 'order_deduction'
    | 'manual_adjustment'
    | 'waste_spoilage'
    | 'waste_damage'
    | 'waste_expiry'
    | 'waste_overproduction'
    | 'stock_take_adjustment'
    | 'transfer_in'
    | 'transfer_out'
    | 'return_to_supplier';
  quantity: number;                    // Positive for IN, negative for OUT
  previousStock: number;
  newStock: number;
  costPerUnit: number;
  totalCost: number;
  referenceType: 'order' | 'purchase_order' | 'stock_take' | 'manual';
  referenceId: string;                 // orderId, poId, stockTakeId
  reason: string;
  notes: string;
  userId: string;
  userName: string;                    // Denormalized
  timestamp: Timestamp;
};
```

---

## Subcollection: `organizations/{orgId}/merchants/{merchantId}/tables`

```typescript
type Table = {
  id: string;
  merchantId: string;
  number: string;                      // "T1", "A01"
  name: string;                        // "Table 1"
  capacity: number;                    // 4
  zone: string;                        // "outdoor", "indoor", "bar", "vip"
  shape: 'round' | 'square' | 'rectangle';
  position: { x: number; y: number }; // Floor plan coordinates
  status: 'available' | 'occupied' | 'reserved' | 'cleaning' | 'blocked';
  currentOrderId: string | null;
  currentCustomerCount: number;
  occupiedSince: Timestamp | null;
  reservationId: string | null;
  qrCodeUrl: string;                   // Generated QR code image
  isActive: boolean;
};
```

---

## Collection: `orders` (Root Level)

```typescript
type Order = {
  id: string;
  orderNumber: string;                 // Sequential: "ORD-20260315-001"
  organizationId: string;
  merchantId: string;
  merchantName: string;                // Denormalized
  eventId: string | null;
  tableId: string | null;
  tableName: string | null;            // Denormalized
  type: 'DINE_IN' | 'TAKEAWAY' | 'DELIVERY';
  status: 'PLACED' | 'CONFIRMED' | 'PREPARING' | 'READY' | 'SERVED' | 'COMPLETED' | 'CANCELLED';
  items: Array<{
    id: string;                        // Unique per line item
    menuItemId: string;
    name: string;                      // Denormalized at order time
    quantity: number;
    unitPrice: number;                 // Price at order time
    modifiers: Array<{
      groupName: string;
      optionName: string;
      priceAdjustment: number;
    }>;
    lineTotal: number;                 // (unitPrice + modifierPrices) × quantity
    status: 'PENDING' | 'PREPARING' | 'READY' | 'SERVED' | 'CANCELLED';
    stationId: string;                 // Kitchen station assignment
    notes: string;                     // Special instructions
    cancelReason: string | null;
  }>;
  pricing: {
    subtotal: number;
    discountAmount: number;
    discountType: 'percentage' | 'fixed' | 'promo' | null;
    discountCode: string | null;
    taxAmount: number;
    serviceChargeAmount: number;
    total: number;
    roundingAdjustment: number;
  };
  customer: {
    id: string | null;
    name: string | null;
    phone: string | null;
  };
  staffId: string | null;
  staffName: string | null;
  statusHistory: Array<{
    status: string;
    timestamp: Timestamp;
    userId: string | null;
    notes: string;
  }>;
  specialInstructions: string;
  createdAt: Timestamp;
  updatedAt: Timestamp;
  completedAt: Timestamp | null;
};
```

---

## Subcollection: `orders/{orderId}/payments`

```typescript
type Payment = {
  id: string;
  orderId: string;
  merchantId: string;
  method: 'cash' | 'promptpay' | 'credit_card' | 'debit_card' | 'transfer' | 'loyalty_points';
  status: 'pending' | 'completed' | 'failed' | 'voided' | 'refunded';
  amount: number;
  tipAmount: number;
  currency: string;                    // "THB"
  reference: string;                   // Payment gateway reference
  gatewayResponse: Record<string, unknown>; // Raw gateway response
  cashDetails: {
    amountReceived: number;
    changeGiven: number;
  } | null;
  processedBy: string;                 // Staff userId
  processedByName: string;
  voidedBy: string | null;
  voidReason: string | null;
  refundedBy: string | null;
  refundReason: string | null;
  createdAt: Timestamp;
  updatedAt: Timestamp;
};
```

---

## Collection: `customers`

```typescript
type Customer = {
  id: string;
  organizationId: string;
  name: string;
  phone: string;                       // Primary identifier
  email: string;
  preferences: {
    favoriteItems: string[];
    dietaryRestrictions: string[];
    preferredLanguage: string;
  };
  loyalty: {
    points: number;
    tier: 'bronze' | 'silver' | 'gold' | 'platinum';
    tierExpiryDate: Timestamp;
    totalPointsEarned: number;
    totalPointsRedeemed: number;
  };
  analytics: {
    totalOrders: number;
    totalSpent: number;
    averageSpend: number;
    firstVisit: Timestamp;
    lastVisit: Timestamp;
    visitCount: number;
  };
  tags: string[];                      // ["vip", "influencer", "regular"]
  notes: string;
  consentGiven: boolean;               // PDPA
  consentDate: Timestamp;
  isActive: boolean;
  createdAt: Timestamp;
  updatedAt: Timestamp;
};
```

---

## Collection: `transactions` (Accounting)

```typescript
type Transaction = {
  id: string;
  organizationId: string;
  merchantId: string;
  type: 'SALE' | 'REFUND' | 'EXPENSE' | 'PURCHASE' | 'ADJUSTMENT' | 'TRANSFER';
  category: string;                    // "food_revenue", "beverage_revenue", "rent", etc.
  description: string;
  amount: number;                      // Always positive
  journalEntries: Array<{
    accountCode: string;               // "4100" (Revenue - Food)
    accountName: string;
    debit: number;
    credit: number;
    description: string;
  }>;
  referenceType: 'order' | 'purchase_order' | 'expense' | 'manual';
  referenceId: string;
  attachments: string[];               // Receipt photos (Storage URLs)
  approvedBy: string | null;
  approvedAt: Timestamp | null;
  period: string;                      // "2026-03" for monthly grouping
  isReconciled: boolean;
  createdBy: string;
  createdAt: Timestamp;
  updatedAt: Timestamp;
};
```

---

## Collection: `reports` (Pre-computed)

```typescript
type Report = {
  id: string;                          // "{merchantId}_{type}_{period}"
  organizationId: string;
  merchantId: string;
  type: 'DAILY_SUMMARY' | 'WEEKLY_PL' | 'MONTHLY_REVIEW' | 'INVENTORY_SNAPSHOT';
  period: string;                      // "2026-03-15" or "2026-W11" or "2026-03"
  data: {
    revenue: {
      total: number;
      food: number;
      beverage: number;
      byCategory: Record<string, number>;
      byPaymentMethod: Record<string, number>;
      byHour: Record<string, number>;
    };
    costs: {
      cogs: number;
      cogsByCategory: Record<string, number>;
    };
    profit: {
      gross: number;
      grossMargin: number;
      net: number;
      netMargin: number;
    };
    operations: {
      totalOrders: number;
      avgTicketSize: number;
      avgPrepTime: number;
      customerCount: number;
      peakHour: string;
      tableTurnover: number;
    };
    inventory: {
      totalValue: number;
      lowStockItems: number;
      wasteValue: number;
      wastePct: number;
    };
  };
  generatedAt: Timestamp;
};
```

---

## Firestore Composite Indexes

```json
{
  "indexes": [
    {
      "collectionGroup": "orders",
      "fields": [
        { "fieldPath": "merchantId", "order": "ASCENDING" },
        { "fieldPath": "status", "order": "ASCENDING" },
        { "fieldPath": "createdAt", "order": "DESCENDING" }
      ]
    },
    {
      "collectionGroup": "orders",
      "fields": [
        { "fieldPath": "merchantId", "order": "ASCENDING" },
        { "fieldPath": "createdAt", "order": "DESCENDING" }
      ]
    },
    {
      "collectionGroup": "orders",
      "fields": [
        { "fieldPath": "organizationId", "order": "ASCENDING" },
        { "fieldPath": "status", "order": "ASCENDING" },
        { "fieldPath": "createdAt", "order": "DESCENDING" }
      ]
    },
    {
      "collectionGroup": "stockMovements",
      "fields": [
        { "fieldPath": "inventoryItemId", "order": "ASCENDING" },
        { "fieldPath": "timestamp", "order": "DESCENDING" }
      ]
    },
    {
      "collectionGroup": "transactions",
      "fields": [
        { "fieldPath": "merchantId", "order": "ASCENDING" },
        { "fieldPath": "type", "order": "ASCENDING" },
        { "fieldPath": "createdAt", "order": "DESCENDING" }
      ]
    },
    {
      "collectionGroup": "transactions",
      "fields": [
        { "fieldPath": "merchantId", "order": "ASCENDING" },
        { "fieldPath": "period", "order": "ASCENDING" }
      ]
    },
    {
      "collectionGroup": "menuItems",
      "fields": [
        { "fieldPath": "categoryId", "order": "ASCENDING" },
        { "fieldPath": "availability.isActive", "order": "ASCENDING" },
        { "fieldPath": "sortOrder", "order": "ASCENDING" }
      ]
    }
  ]
}
```

---

**Next:** `06-development-guide.md` — Setup instructions and coding patterns for AI-assisted development
