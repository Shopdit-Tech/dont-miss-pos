import {
  collection, query, where, orderBy, getDocs, addDoc, updateDoc,
  doc, serverTimestamp, writeBatch,
} from 'firebase/firestore';
import { db } from '@/lib/firebase/config';
import { InventoryItem, StockMovement, PurchaseOrder, Supplier } from '@/types/inventory';
import { RecipeIngredient } from '@/types/menu';

const merchantPath = (orgId: string, merchantId: string) =>
  `organizations/${orgId}/merchants/${merchantId}`;

export const getInventoryItems = async (orgId: string, merchantId: string): Promise<InventoryItem[]> => {
  const path = `${merchantPath(orgId, merchantId)}/inventory`;
  const q = query(collection(db, path), orderBy('name', 'asc'));
  const snap = await getDocs(q);
  return snap.docs.map((d) => ({ id: d.id, ...d.data() })) as InventoryItem[];
};

export const getLowStockItems = async (orgId: string, merchantId: string): Promise<InventoryItem[]> => {
  const items = await getInventoryItems(orgId, merchantId);
  return items.filter((item) => item.currentStock <= item.reorderPoint);
};

export const createInventoryItem = async (orgId: string, merchantId: string, data: Omit<InventoryItem, 'id' | 'createdAt' | 'updatedAt'>): Promise<string> => {
  const path = `${merchantPath(orgId, merchantId)}/inventory`;
  const ref = await addDoc(collection(db, path), { ...data, createdAt: serverTimestamp(), updatedAt: serverTimestamp() });
  return ref.id;
};

export const updateInventoryItem = async (orgId: string, merchantId: string, itemId: string, data: Partial<InventoryItem>): Promise<void> => {
  await updateDoc(doc(db, `${merchantPath(orgId, merchantId)}/inventory/${itemId}`), { ...data, updatedAt: serverTimestamp() });
};

export const adjustStock = async (
  orgId: string, merchantId: string, itemId: string,
  quantity: number, type: StockMovement['type'], subType: StockMovement['subType'],
  reason: string, userId: string, userName: string, referenceId = ''
): Promise<void> => {
  const itemPath = `${merchantPath(orgId, merchantId)}/inventory/${itemId}`;
  const movementPath = `${merchantPath(orgId, merchantId)}/stockMovements`;

  const itemSnap = await getDocs(query(collection(db, `${merchantPath(orgId, merchantId)}/inventory`), where('__name__', '==', itemId)));
  if (itemSnap.empty) return;
  const item = itemSnap.docs[0].data() as InventoryItem;
  const newStock = item.currentStock + quantity;

  const batch = writeBatch(db);
  batch.update(doc(db, itemPath), { currentStock: newStock, availableStock: newStock - item.reservedStock, updatedAt: serverTimestamp() });
  batch.set(doc(collection(db, movementPath)), {
    inventoryItemId: itemId, inventoryItemName: item.name, merchantId,
    type, subType, quantity, previousStock: item.currentStock, newStock,
    costPerUnit: item.costPerUnit, totalCost: Math.abs(quantity) * item.costPerUnit,
    referenceType: referenceId ? 'order' : 'manual', referenceId,
    reason, notes: '', userId, userName, timestamp: serverTimestamp(),
  });
  await batch.commit();
};

export const deductStockForOrder = async (
  orgId: string, merchantId: string, ingredients: RecipeIngredient[],
  orderId: string, userId: string, userName: string
): Promise<void> => {
  for (const ing of ingredients) {
    await adjustStock(orgId, merchantId, ing.inventoryItemId, -ing.quantity,
      'OUT', 'order_deduction', `Order ${orderId}`, userId, userName, orderId);
  }
};

export const getStockMovements = async (orgId: string, merchantId: string, itemId?: string): Promise<StockMovement[]> => {
  const path = `${merchantPath(orgId, merchantId)}/stockMovements`;
  const constraints = itemId
    ? [where('inventoryItemId', '==', itemId), orderBy('timestamp', 'desc')]
    : [orderBy('timestamp', 'desc')];
  const q = query(collection(db, path), ...constraints);
  const snap = await getDocs(q);
  return snap.docs.map((d) => ({ id: d.id, ...d.data() })) as StockMovement[];
};

export const getSuppliers = async (orgId: string, merchantId: string): Promise<Supplier[]> => {
  const path = `${merchantPath(orgId, merchantId)}/suppliers`;
  const q = query(collection(db, path), orderBy('name', 'asc'));
  const snap = await getDocs(q);
  return snap.docs.map((d) => ({ id: d.id, ...d.data() })) as Supplier[];
};

export const createPurchaseOrder = async (orgId: string, merchantId: string, data: Omit<PurchaseOrder, 'id' | 'createdAt' | 'updatedAt'>): Promise<string> => {
  const path = `${merchantPath(orgId, merchantId)}/purchaseOrders`;
  const ref = await addDoc(collection(db, path), { ...data, createdAt: serverTimestamp(), updatedAt: serverTimestamp() });
  return ref.id;
};

export const getPurchaseOrders = async (orgId: string, merchantId: string): Promise<PurchaseOrder[]> => {
  const path = `${merchantPath(orgId, merchantId)}/purchaseOrders`;
  const q = query(collection(db, path), orderBy('createdAt', 'desc'));
  const snap = await getDocs(q);
  return snap.docs.map((d) => ({ id: d.id, ...d.data() })) as PurchaseOrder[];
};
