import { Timestamp } from 'firebase/firestore';

export type PaymentMethod =
  | 'cash'
  | 'promptpay'
  | 'credit_card'
  | 'debit_card'
  | 'transfer'
  | 'loyalty_points';

export type PaymentStatus = 'pending' | 'completed' | 'failed' | 'voided' | 'refunded';

export type Payment = {
  id: string;
  orderId: string;
  merchantId: string;
  method: PaymentMethod;
  status: PaymentStatus;
  amount: number;
  tipAmount: number;
  currency: string;
  reference: string;
  gatewayResponse: Record<string, unknown>;
  cashDetails: {
    amountReceived: number;
    changeGiven: number;
  } | null;
  processedBy: string;
  processedByName: string;
  voidedBy: string | null;
  voidReason: string | null;
  refundedBy: string | null;
  refundReason: string | null;
  createdAt: Timestamp;
  updatedAt: Timestamp;
};

export type RegisterSession = {
  id: string;
  merchantId: string;
  staffId: string;
  staffName: string;
  openedAt: Timestamp;
  closedAt: Timestamp | null;
  openingFloat: number;
  closingCash: number | null;
  expectedCash: number;
  variance: number | null;
  status: 'open' | 'closed';
  cashDrops: Array<{
    amount: number;
    timestamp: Timestamp;
    notes: string;
  }>;
  summary: {
    totalSales: number;
    totalOrders: number;
    cashSales: number;
    cardSales: number;
    promptpaySales: number;
    totalRefunds: number;
    totalVoids: number;
    totalDiscounts: number;
    totalTips: number;
  } | null;
};

export type SplitBillOption = {
  type: 'equal' | 'by_item' | 'custom';
  splits: Array<{
    label: string;
    amount: number;
    items?: string[];
    paymentMethod?: PaymentMethod;
    paid: boolean;
  }>;
};
