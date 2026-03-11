export * from './auth';
export * from './merchant';
export * from './menu';
export * from './order';
export * from './inventory';
export * from './payment';
export * from './table';

export type DailyReport = {
  id: string;
  organizationId: string;
  merchantId: string;
  type: 'DAILY_SUMMARY' | 'WEEKLY_PL' | 'MONTHLY_REVIEW' | 'INVENTORY_SNAPSHOT';
  period: string;
  data: ReportData;
  generatedAt: Date;
};

export type ReportData = {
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

export type Customer = {
  id: string;
  organizationId: string;
  name: string;
  phone: string;
  email: string;
  preferences: {
    favoriteItems: string[];
    dietaryRestrictions: string[];
    preferredLanguage: string;
  };
  loyalty: {
    points: number;
    tier: 'bronze' | 'silver' | 'gold' | 'platinum';
    totalPointsEarned: number;
    totalPointsRedeemed: number;
  };
  analytics: {
    totalOrders: number;
    totalSpent: number;
    averageSpend: number;
    visitCount: number;
    firstVisit: Date;
    lastVisit: Date;
  };
  tags: string[];
  notes: string;
  consentGiven: boolean;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
};

export type Transaction = {
  id: string;
  organizationId: string;
  merchantId: string;
  type: 'SALE' | 'REFUND' | 'EXPENSE' | 'PURCHASE' | 'ADJUSTMENT' | 'TRANSFER';
  category: string;
  description: string;
  amount: number;
  journalEntries: JournalEntry[];
  referenceType: 'order' | 'purchase_order' | 'expense' | 'manual';
  referenceId: string;
  attachments: string[];
  approvedBy: string | null;
  period: string;
  isReconciled: boolean;
  createdBy: string;
  createdAt: Date;
  updatedAt: Date;
};

export type JournalEntry = {
  accountCode: string;
  accountName: string;
  debit: number;
  credit: number;
  description: string;
};
