import {
  collection, query, where, orderBy, getDocs, addDoc, updateDoc,
  deleteDoc, doc, serverTimestamp,
} from 'firebase/firestore';
import { db } from '@/lib/firebase/config';
import { MenuCategory, MenuItem, ModifierGroup, CreateMenuItemInput, CreateCategoryInput } from '@/types/menu';

const merchantPath = (orgId: string, merchantId: string) =>
  `organizations/${orgId}/merchants/${merchantId}`;

export const getCategories = async (orgId: string, merchantId: string): Promise<MenuCategory[]> => {
  const path = `${merchantPath(orgId, merchantId)}/menuCategories`;
  const q = query(collection(db, path), orderBy('sortOrder', 'asc'));
  const snap = await getDocs(q);
  return snap.docs.map((d) => ({ id: d.id, ...d.data() })) as MenuCategory[];
};

export const createCategory = async (orgId: string, merchantId: string, data: CreateCategoryInput): Promise<string> => {
  const path = `${merchantPath(orgId, merchantId)}/menuCategories`;
  const ref = await addDoc(collection(db, path), { ...data, createdAt: serverTimestamp(), updatedAt: serverTimestamp() });
  return ref.id;
};

export const updateCategory = async (orgId: string, merchantId: string, categoryId: string, data: Partial<MenuCategory>): Promise<void> => {
  await updateDoc(doc(db, `${merchantPath(orgId, merchantId)}/menuCategories/${categoryId}`), { ...data, updatedAt: serverTimestamp() });
};

export const deleteCategory = async (orgId: string, merchantId: string, categoryId: string): Promise<void> => {
  await deleteDoc(doc(db, `${merchantPath(orgId, merchantId)}/menuCategories/${categoryId}`));
};

export const getMenuItems = async (orgId: string, merchantId: string, categoryId?: string): Promise<MenuItem[]> => {
  const path = `${merchantPath(orgId, merchantId)}/menuItems`;
  const constraints = categoryId
    ? [where('categoryId', '==', categoryId), orderBy('sortOrder', 'asc')]
    : [orderBy('sortOrder', 'asc')];
  const q = query(collection(db, path), ...constraints);
  const snap = await getDocs(q);
  return snap.docs.map((d) => ({ id: d.id, ...d.data() })) as MenuItem[];
};

export const getActiveMenuItems = async (orgId: string, merchantId: string): Promise<MenuItem[]> => {
  const path = `${merchantPath(orgId, merchantId)}/menuItems`;
  const q = query(collection(db, path), where('availability.isActive', '==', true), where('availability.isSoldOut', '==', false), orderBy('sortOrder', 'asc'));
  const snap = await getDocs(q);
  return snap.docs.map((d) => ({ id: d.id, ...d.data() })) as MenuItem[];
};

export const createMenuItem = async (orgId: string, merchantId: string, data: CreateMenuItemInput): Promise<string> => {
  const path = `${merchantPath(orgId, merchantId)}/menuItems`;
  const margin = data.price > 0 ? Math.round(((data.price - data.costPrice) / data.price) * 100) : 0;
  const ref = await addDoc(collection(db, path), {
    ...data, marginPercent: margin,
    analytics: { totalOrders: 0, totalRevenue: 0, avgRating: 0, ratingCount: 0 },
    createdAt: serverTimestamp(), updatedAt: serverTimestamp(),
  });
  return ref.id;
};

export const updateMenuItem = async (orgId: string, merchantId: string, itemId: string, data: Partial<MenuItem>): Promise<void> => {
  await updateDoc(doc(db, `${merchantPath(orgId, merchantId)}/menuItems/${itemId}`), { ...data, updatedAt: serverTimestamp() });
};

export const toggleItemSoldOut = async (orgId: string, merchantId: string, itemId: string, isSoldOut: boolean): Promise<void> => {
  await updateDoc(doc(db, `${merchantPath(orgId, merchantId)}/menuItems/${itemId}`), { 'availability.isSoldOut': isSoldOut, updatedAt: serverTimestamp() });
};

export const deleteMenuItem = async (orgId: string, merchantId: string, itemId: string): Promise<void> => {
  await deleteDoc(doc(db, `${merchantPath(orgId, merchantId)}/menuItems/${itemId}`));
};

export const getModifierGroups = async (orgId: string, merchantId: string): Promise<ModifierGroup[]> => {
  const path = `${merchantPath(orgId, merchantId)}/modifierGroups`;
  const q = query(collection(db, path), orderBy('sortOrder', 'asc'));
  const snap = await getDocs(q);
  return snap.docs.map((d) => ({ id: d.id, ...d.data() })) as ModifierGroup[];
};
