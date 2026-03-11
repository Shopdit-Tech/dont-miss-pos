import { Timestamp } from 'firebase/firestore';

export type OrderStatus =
  | 'PLACED'
  | 'CONFIRMED'
  | 'PREPARING'
  | 'READY'
  | 'SERVED'
  | 'COMPLETED'
  | 'CANCELLED';

export type OrderType = 'DINE_IN' | 'TAKEAWAY' | 'DELIVERY';
export type OrderItemStatus = 'PENDING' | 'PREPARING' | 'READY' | 'SERVED' | 'CANCELLED';

export type OrderItemModifier = {
  groupName: string;
  optionName: string;
  priceAdjustment: number;
};

export type OrderItem = {
  id: string;
  menuItemId: string;
  name: string;
  quantity: number;
  unitPrice: number;
  modifiers: OrderItemModifier[];
  lineTotal: number;
  status: OrderItemStatus;
  stationId: string;
  notes: string;
  cancelReason: string | null;
};

export type OrderPricing = {
  subtotal: number;
  discountAmount: number;
  discountType: 'percentage' | 'fixed' | 'promo' | null;
  discountCode: string | null;
  taxAmount: number;
  serviceChargeAmount: number;
  total: number;
  roundingAdjustment: number;
};

export type StatusHistoryEntry = {
  status: string;
  timestamp: Timestamp;
  userId: string | null;
  notes: string;
};

export type Order = {
  id: string;
  orderNumber: string;
  organizationId: string;
  merchantId: string;
  merchantName: string;
  eventId: string | null;
  tableId: string | null;
  tableName: string | null;
  type: OrderType;
  status: OrderStatus;
  items: OrderItem[];
  pricing: OrderPricing;
  customer: {
    id: string | null;
    name: string | null;
    phone: string | null;
  };
  staffId: string | null;
  staffName: string | null;
  statusHistory: StatusHistoryEntry[];
  specialInstructions: string;
  createdAt: Timestamp;
  updatedAt: Timestamp;
  completedAt: Timestamp | null;
};

export type CreateOrderInput = {
  organizationId: string;
  merchantId: string;
  merchantName: string;
  tableId: string | null;
  tableName: string | null;
  type: OrderType;
  items: Omit<OrderItem, 'status' | 'cancelReason'>[];
  pricing: OrderPricing;
  customer: { id: string | null; name: string | null; phone: string | null };
  specialInstructions: string;
};

export type CartItem = {
  id: string;
  menuItemId: string;
  name: string;
  price: number;
  quantity: number;
  modifiers: OrderItemModifier[];
  notes: string;
  photo: string;
};
