import { Timestamp } from 'firebase/firestore';

export type InventoryCategory =
  | 'raw_ingredient'
  | 'prepared'
  | 'packaging'
  | 'consumable'
  | 'beverage';

export type CostMethod = 'weighted_average' | 'fifo';

export type InventorySupplier = {
  supplierId: string;
  supplierName: string;
  unitPrice: number;
  leadTimeDays: number;
  isPreferred: boolean;
};

export type InventoryBatch = {
  batchId: string;
  quantity: number;
  costPerUnit: number;
  receivedDate: Timestamp;
  expiryDate: Timestamp | null;
  supplierPOId: string;
};

export type InventoryItem = {
  id: string;
  merchantId: string;
  name: string;
  sku: string;
  barcode: string;
  category: InventoryCategory;
  unit: string;
  currentStock: number;
  reservedStock: number;
  availableStock: number;
  costPerUnit: number;
  costMethod: CostMethod;
  minStock: number;
  reorderPoint: number;
  reorderQuantity: number;
  location: string;
  suppliers: InventorySupplier[];
  expiryTracking: boolean;
  batches: InventoryBatch[];
  isActive: boolean;
  createdAt: Timestamp;
  updatedAt: Timestamp;
};

export type StockMovementType = 'IN' | 'OUT' | 'ADJUSTMENT' | 'TRANSFER' | 'WASTE';

export type StockMovementSubType =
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

export type StockMovement = {
  id: string;
  inventoryItemId: string;
  inventoryItemName: string;
  merchantId: string;
  type: StockMovementType;
  subType: StockMovementSubType;
  quantity: number;
  previousStock: number;
  newStock: number;
  costPerUnit: number;
  totalCost: number;
  referenceType: 'order' | 'purchase_order' | 'stock_take' | 'manual';
  referenceId: string;
  reason: string;
  notes: string;
  userId: string;
  userName: string;
  timestamp: Timestamp;
};

export type PurchaseOrderStatus = 'DRAFT' | 'SENT' | 'PARTIALLY_RECEIVED' | 'RECEIVED' | 'CANCELLED';

export type PurchaseOrderItem = {
  inventoryItemId: string;
  inventoryItemName: string;
  quantity: number;
  unitPrice: number;
  receivedQuantity: number;
  unit: string;
};

export type PurchaseOrder = {
  id: string;
  merchantId: string;
  supplierId: string;
  supplierName: string;
  orderNumber: string;
  status: PurchaseOrderStatus;
  items: PurchaseOrderItem[];
  subtotal: number;
  tax: number;
  total: number;
  notes: string;
  expectedDeliveryDate: Timestamp | null;
  createdBy: string;
  approvedBy: string | null;
  createdAt: Timestamp;
  updatedAt: Timestamp;
};

export type Supplier = {
  id: string;
  merchantId: string;
  name: string;
  contactPerson: string;
  phone: string;
  email: string;
  address: string;
  paymentTerms: string;
  taxId: string;
  isActive: boolean;
  createdAt: Timestamp;
  updatedAt: Timestamp;
};
