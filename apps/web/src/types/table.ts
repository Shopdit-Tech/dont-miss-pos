import { Timestamp } from 'firebase/firestore';

export type TableStatus = 'available' | 'occupied' | 'reserved' | 'cleaning' | 'blocked';
export type TableShape = 'round' | 'square' | 'rectangle';

export type Table = {
  id: string;
  merchantId: string;
  number: string;
  name: string;
  capacity: number;
  zone: string;
  shape: TableShape;
  position: { x: number; y: number };
  status: TableStatus;
  currentOrderId: string | null;
  currentCustomerCount: number;
  occupiedSince: Timestamp | null;
  reservationId: string | null;
  qrCodeUrl: string;
  isActive: boolean;
};

export type Reservation = {
  id: string;
  merchantId: string;
  tableId: string;
  customerName: string;
  customerPhone: string;
  partySize: number;
  date: string;
  time: string;
  duration: number;
  status: 'confirmed' | 'seated' | 'completed' | 'cancelled' | 'no_show';
  specialRequests: string;
  createdAt: Timestamp;
  updatedAt: Timestamp;
};
