import {
  collection, doc, getDoc, getDocs, addDoc, updateDoc,
  serverTimestamp, query, where,
} from 'firebase/firestore';
import { db } from '@/lib/firebase/config';
import { Organization, Merchant } from '@/types/merchant';

export const createOrganization = async (data: {
  name: string;
  ownerId: string;
  ownerName: string;
  ownerEmail: string;
  ownerPhone: string;
}): Promise<string> => {
  const slug = data.name.toLowerCase().replace(/[^a-z0-9]+/g, '-');
  const ref = await addDoc(collection(db, 'organizations'), {
    name: data.name,
    slug,
    logo: '',
    plan: 'free',
    settings: {
      currency: 'THB',
      timezone: 'Asia/Bangkok',
      language: 'th',
      taxRate: 7,
      taxInclusive: true,
      serviceChargeRate: 0,
      defaultPaymentMethods: ['cash', 'promptpay'],
    },
    owner: {
      userId: data.ownerId,
      name: data.ownerName,
      email: data.ownerEmail,
      phone: data.ownerPhone,
    },
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  });
  return ref.id;
};

export const getOrganization = async (orgId: string): Promise<Organization | null> => {
  const snap = await getDoc(doc(db, 'organizations', orgId));
  if (!snap.exists()) return null;
  return { id: snap.id, ...snap.data() } as Organization;
};

export const updateOrganization = async (orgId: string, data: Partial<Organization>): Promise<void> => {
  await updateDoc(doc(db, 'organizations', orgId), {
    ...data,
    updatedAt: serverTimestamp(),
  });
};

export const getUserOrganizations = async (userId: string): Promise<Organization[]> => {
  const q = query(collection(db, 'organizations'), where('owner.userId', '==', userId));
  const snap = await getDocs(q);
  return snap.docs.map((d) => ({ id: d.id, ...d.data() })) as Organization[];
};

export const createMerchant = async (orgId: string, data: {
  name: string;
  type: Merchant['type'];
  description: string;
  phone: string;
  address: string;
}): Promise<string> => {
  const slug = data.name.toLowerCase().replace(/[^a-z0-9]+/g, '-');
  const ref = await addDoc(collection(db, `organizations/${orgId}/merchants`), {
    organizationId: orgId,
    name: data.name,
    slug,
    type: data.type,
    logo: '',
    coverImage: '',
    description: data.description,
    contact: {
      phone: data.phone,
      email: '',
      address: data.address,
      socialMedia: { instagram: '', facebook: '', line: '' },
    },
    businessInfo: {
      taxId: '',
      businessLicense: '',
      bankAccount: { bankName: '', accountNumber: '', accountName: '' },
    },
    operatingHours: {
      monday: { isOpen: true, openTime: '10:00', closeTime: '22:00' },
      tuesday: { isOpen: true, openTime: '10:00', closeTime: '22:00' },
      wednesday: { isOpen: true, openTime: '10:00', closeTime: '22:00' },
      thursday: { isOpen: true, openTime: '10:00', closeTime: '22:00' },
      friday: { isOpen: true, openTime: '10:00', closeTime: '22:00' },
      saturday: { isOpen: true, openTime: '10:00', closeTime: '24:00' },
      sunday: { isOpen: false, openTime: '10:00', closeTime: '22:00' },
    },
    settings: {
      autoAcceptOrders: true,
      defaultPrepTime: 15,
      enableQrOrdering: true,
      enableReservations: false,
      enableDelivery: false,
      receiptTemplate: { header: '', footer: 'Thank you!', showLogo: true },
    },
    status: 'active',
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  });
  return ref.id;
};

export const getMerchant = async (orgId: string, merchantId: string): Promise<Merchant | null> => {
  const snap = await getDoc(doc(db, `organizations/${orgId}/merchants`, merchantId));
  if (!snap.exists()) return null;
  return { id: snap.id, ...snap.data() } as Merchant;
};

export const getMerchants = async (orgId: string): Promise<Merchant[]> => {
  const snap = await getDocs(collection(db, `organizations/${orgId}/merchants`));
  return snap.docs.map((d) => ({ id: d.id, ...d.data() })) as Merchant[];
};

export const updateMerchant = async (orgId: string, merchantId: string, data: Partial<Merchant>): Promise<void> => {
  await updateDoc(doc(db, `organizations/${orgId}/merchants`, merchantId), {
    ...data,
    updatedAt: serverTimestamp(),
  });
};
