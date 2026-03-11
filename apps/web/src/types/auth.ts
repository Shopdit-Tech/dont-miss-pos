export type UserRole =
  | 'super_admin'
  | 'merchant_owner'
  | 'manager'
  | 'cashier'
  | 'kitchen'
  | 'floor_staff'
  | 'accountant'
  | 'marketing';

export type UserProfile = {
  uid: string;
  email: string;
  displayName: string;
  photoURL: string | null;
  phone: string | null;
  role: UserRole;
  organizationId: string;
  merchantId: string | null;
  merchantIds: string[];
  permissions: string[];
  pin: string | null;
  isActive: boolean;
  lastLoginAt: Date | null;
  createdAt: Date;
  updatedAt: Date;
};

export type AuthState = {
  user: UserProfile | null;
  loading: boolean;
  error: string | null;
};

export type LoginCredentials = {
  email: string;
  password: string;
};

export type PinLoginCredentials = {
  pin: string;
  merchantId: string;
};
