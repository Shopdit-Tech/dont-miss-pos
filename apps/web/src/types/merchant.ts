import { Timestamp } from 'firebase/firestore';

export type MerchantType = 'restaurant' | 'bar' | 'cafe' | 'food_truck' | 'popup';
export type MerchantStatus = 'active' | 'inactive' | 'pending_approval' | 'suspended';

export type Organization = {
  id: string;
  name: string;
  slug: string;
  logo: string;
  plan: 'free' | 'starter' | 'pro' | 'enterprise';
  settings: OrganizationSettings;
  owner: {
    userId: string;
    name: string;
    email: string;
    phone: string;
  };
  createdAt: Timestamp;
  updatedAt: Timestamp;
};

export type OrganizationSettings = {
  currency: string;
  timezone: string;
  language: string;
  taxRate: number;
  taxInclusive: boolean;
  serviceChargeRate: number;
  defaultPaymentMethods: string[];
};

export type Merchant = {
  id: string;
  organizationId: string;
  name: string;
  slug: string;
  type: MerchantType;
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
    businessLicense: string;
    bankAccount: {
      bankName: string;
      accountNumber: string;
      accountName: string;
    };
  };
  operatingHours: Record<string, {
    isOpen: boolean;
    openTime: string;
    closeTime: string;
  }>;
  settings: MerchantSettings;
  status: MerchantStatus;
  createdAt: Timestamp;
  updatedAt: Timestamp;
};

export type MerchantSettings = {
  autoAcceptOrders: boolean;
  defaultPrepTime: number;
  enableQrOrdering: boolean;
  enableReservations: boolean;
  enableDelivery: boolean;
  receiptTemplate: {
    header: string;
    footer: string;
    showLogo: boolean;
  };
};
