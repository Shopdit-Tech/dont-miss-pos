import {
  collection, query, where, orderBy, getDocs, addDoc, updateDoc,
  doc, serverTimestamp,
} from 'firebase/firestore';
import { db } from '@/lib/firebase/config';
import { Payment, PaymentMethod, RegisterSession, SplitBillOption } from '@/types/payment';
import { Order } from '@/types/order';

export const createPayment = async (
  orderId: string, merchantId: string, method: PaymentMethod,
  amount: number, tipAmount: number, processedBy: string, processedByName: string,
  cashDetails?: { amountReceived: number; changeGiven: number },
  reference = ''
): Promise<string> => {
  const ref = await addDoc(collection(db, 'orders', orderId, 'payments'), {
    orderId, merchantId, method, status: 'completed', amount, tipAmount,
    currency: 'THB', reference,
    gatewayResponse: {},
    cashDetails: cashDetails ?? null,
    processedBy, processedByName,
    voidedBy: null, voidReason: null,
    refundedBy: null, refundReason: null,
    createdAt: serverTimestamp(), updatedAt: serverTimestamp(),
  });
  return ref.id;
};

export const getPaymentsForOrder = async (orderId: string): Promise<Payment[]> => {
  const q = query(collection(db, 'orders', orderId, 'payments'), orderBy('createdAt', 'desc'));
  const snap = await getDocs(q);
  return snap.docs.map((d) => ({ id: d.id, ...d.data() })) as Payment[];
};

export const voidPayment = async (orderId: string, paymentId: string, userId: string, reason: string): Promise<void> => {
  await updateDoc(doc(db, 'orders', orderId, 'payments', paymentId), {
    status: 'voided', voidedBy: userId, voidReason: reason, updatedAt: serverTimestamp(),
  });
};

export const refundPayment = async (orderId: string, paymentId: string, userId: string, reason: string): Promise<void> => {
  await updateDoc(doc(db, 'orders', orderId, 'payments', paymentId), {
    status: 'refunded', refundedBy: userId, refundReason: reason, updatedAt: serverTimestamp(),
  });
};

export const openRegister = async (merchantId: string, staffId: string, staffName: string, openingFloat: number): Promise<string> => {
  const ref = await addDoc(collection(db, 'registerSessions'), {
    merchantId, staffId, staffName,
    openedAt: serverTimestamp(), closedAt: null,
    openingFloat, closingCash: null, expectedCash: openingFloat, variance: null,
    status: 'open', cashDrops: [],
    summary: null,
  });
  return ref.id;
};

export const closeRegister = async (sessionId: string, closingCash: number, summary: RegisterSession['summary']): Promise<void> => {
  const sessionRef = doc(db, 'registerSessions', sessionId);
  const snap = await getDocs(query(collection(db, 'registerSessions'), where('__name__', '==', sessionId)));
  if (snap.empty) return;
  const session = snap.docs[0].data() as RegisterSession;
  const expectedCash = session.openingFloat + (summary?.cashSales ?? 0) - session.cashDrops.reduce((s, d) => s + d.amount, 0);
  await updateDoc(sessionRef, {
    closedAt: serverTimestamp(), closingCash, expectedCash,
    variance: closingCash - expectedCash, status: 'closed', summary,
  });
};

export const getActiveRegister = async (merchantId: string): Promise<RegisterSession | null> => {
  const q = query(collection(db, 'registerSessions'), where('merchantId', '==', merchantId), where('status', '==', 'open'));
  const snap = await getDocs(q);
  if (snap.empty) return null;
  return { id: snap.docs[0].id, ...snap.docs[0].data() } as RegisterSession;
};

export const calculateSplitBill = (order: Order, option: SplitBillOption): SplitBillOption => {
  const total = order.pricing.total;
  if (option.type === 'equal') {
    const perPerson = Math.ceil(total / option.splits.length);
    return {
      ...option,
      splits: option.splits.map((s) => ({ ...s, amount: perPerson })),
    };
  }
  return option;
};

export const generatePromptPayQR = (amount: number, phoneOrId: string): string => {
  return `https://promptpay.io/${phoneOrId}/${amount.toFixed(2)}`;
};
