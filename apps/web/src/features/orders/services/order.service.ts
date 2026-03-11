import {
  collection, query, where, orderBy, limit, getDocs, addDoc, updateDoc,
  doc, serverTimestamp, onSnapshot, Timestamp, Unsubscribe,
} from 'firebase/firestore';
import { db } from '@/lib/firebase/config';
import { Order, OrderStatus, CreateOrderInput } from '@/types/order';

export const getOrders = async (merchantId: string, status?: OrderStatus): Promise<Order[]> => {
  const constraints = [
    where('merchantId', '==', merchantId),
    orderBy('createdAt', 'desc'),
    limit(50),
  ];
  if (status) constraints.splice(1, 0, where('status', '==', status));
  const q = query(collection(db, 'orders'), ...constraints);
  const snap = await getDocs(q);
  return snap.docs.map((d) => ({ id: d.id, ...d.data() })) as Order[];
};

export const getActiveOrders = async (merchantId: string): Promise<Order[]> => {
  const q = query(
    collection(db, 'orders'),
    where('merchantId', '==', merchantId),
    where('status', 'in', ['PLACED', 'CONFIRMED', 'PREPARING', 'READY']),
    orderBy('createdAt', 'desc')
  );
  const snap = await getDocs(q);
  return snap.docs.map((d) => ({ id: d.id, ...d.data() })) as Order[];
};

export const createOrder = async (input: CreateOrderInput): Promise<string> => {
  const orderNumber = `ORD-${Date.now().toString(36).toUpperCase()}`;
  const items = input.items.map((item) => ({
    ...item,
    status: 'PENDING' as const,
    cancelReason: null,
  }));
  const ref = await addDoc(collection(db, 'orders'), {
    ...input,
    items,
    orderNumber,
    status: 'PLACED',
    statusHistory: [{ status: 'PLACED', timestamp: Timestamp.now(), userId: null, notes: 'Order placed' }],
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
    completedAt: null,
  });
  return ref.id;
};

export const updateOrderStatus = async (orderId: string, status: OrderStatus, _userId: string | null, _notes = ''): Promise<void> => {
  const updates: Record<string, unknown> = {
    status,
    updatedAt: serverTimestamp(),
  };
  if (status === 'COMPLETED' || status === 'CANCELLED') {
    updates.completedAt = serverTimestamp();
  }
  await updateDoc(doc(db, 'orders', orderId), updates);
};

export const updateOrderItemStatus = async (orderId: string, itemId: string, status: string): Promise<void> => {
  const orderRef = doc(db, 'orders', orderId);
  const snap = await getDocs(query(collection(db, 'orders'), where('__name__', '==', orderId)));
  if (snap.empty) return;
  const order = snap.docs[0].data() as Order;
  const updatedItems = order.items.map((item) =>
    item.id === itemId ? { ...item, status } : item
  );
  await updateDoc(orderRef, { items: updatedItems, updatedAt: serverTimestamp() });
};

export const subscribeToActiveOrders = (
  merchantId: string,
  callback: (orders: Order[]) => void
): Unsubscribe => {
  const q = query(
    collection(db, 'orders'),
    where('merchantId', '==', merchantId),
    where('status', 'in', ['PLACED', 'CONFIRMED', 'PREPARING', 'READY']),
    orderBy('createdAt', 'desc')
  );
  return onSnapshot(q, (snap) => {
    callback(snap.docs.map((d) => ({ id: d.id, ...d.data() })) as Order[]);
  });
};

export const subscribeToKitchenOrders = (
  merchantId: string,
  stationId: string | null,
  callback: (orders: Order[]) => void
): Unsubscribe => {
  const q = query(
    collection(db, 'orders'),
    where('merchantId', '==', merchantId),
    where('status', 'in', ['CONFIRMED', 'PREPARING']),
    orderBy('createdAt', 'asc')
  );
  return onSnapshot(q, (snap) => {
    let orders = snap.docs.map((d) => ({ id: d.id, ...d.data() })) as Order[];
    if (stationId) {
      orders = orders.map((order) => ({
        ...order,
        items: order.items.filter((item) => item.stationId === stationId),
      })).filter((order) => order.items.length > 0);
    }
    callback(orders);
  });
};

export const getTodayOrderStats = async (merchantId: string) => {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const q = query(
    collection(db, 'orders'),
    where('merchantId', '==', merchantId),
    where('createdAt', '>=', Timestamp.fromDate(today)),
    orderBy('createdAt', 'desc')
  );
  const snap = await getDocs(q);
  const orders = snap.docs.map((d) => d.data()) as Order[];
  const totalRevenue = orders.filter((o) => o.status !== 'CANCELLED').reduce((sum, o) => sum + o.pricing.total, 0);
  const totalOrders = orders.filter((o) => o.status !== 'CANCELLED').length;
  const avgTicket = totalOrders > 0 ? totalRevenue / totalOrders : 0;
  return { totalRevenue, totalOrders, avgTicket, orders };
};
