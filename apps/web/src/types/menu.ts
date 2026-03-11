import { Timestamp } from 'firebase/firestore';

export type LocalizedText = {
  th: string;
  en: string;
};

export type MenuCategory = {
  id: string;
  merchantId: string;
  name: LocalizedText;
  description: LocalizedText;
  image: string;
  icon: string;
  sortOrder: number;
  parentCategoryId: string | null;
  isActive: boolean;
  schedule: CategorySchedule;
  createdAt: Timestamp;
  updatedAt: Timestamp;
};

export type CategorySchedule = {
  type: 'always' | 'scheduled';
  windows: Array<{
    days: string[];
    startTime: string;
    endTime: string;
  }>;
};

export type MenuItem = {
  id: string;
  merchantId: string;
  categoryId: string;
  name: LocalizedText;
  description: LocalizedText;
  price: number;
  costPrice: number;
  marginPercent: number;
  photos: string[];
  sku: string;
  barcode: string;
  prepTime: number;
  sortOrder: number;
  tags: string[];
  dietary: DietaryInfo;
  allergens: string[];
  modifierGroupIds: string[];
  recipe: RecipeInfo;
  availability: ItemAvailability;
  analytics: ItemAnalytics;
  createdAt: Timestamp;
  updatedAt: Timestamp;
};

export type DietaryInfo = {
  spicyLevel: 0 | 1 | 2 | 3;
  isVegetarian: boolean;
  isVegan: boolean;
  isGlutenFree: boolean;
  containsAlcohol: boolean;
};

export type RecipeIngredient = {
  inventoryItemId: string;
  inventoryItemName: string;
  quantity: number;
  unit: string;
};

export type RecipeInfo = {
  ingredients: RecipeIngredient[];
  instructions: string;
};

export type ItemAvailability = {
  isActive: boolean;
  isSoldOut: boolean;
  autoDisableOnStockout: boolean;
  schedule: CategorySchedule;
  seasonalStart: Timestamp | null;
  seasonalEnd: Timestamp | null;
};

export type ItemAnalytics = {
  totalOrders: number;
  totalRevenue: number;
  avgRating: number;
  ratingCount: number;
};

export type ModifierGroup = {
  id: string;
  merchantId: string;
  name: LocalizedText;
  isRequired: boolean;
  selectionType: 'single' | 'multiple';
  minSelections: number;
  maxSelections: number;
  options: ModifierOption[];
  sortOrder: number;
  createdAt: Timestamp;
  updatedAt: Timestamp;
};

export type ModifierOption = {
  id: string;
  name: LocalizedText;
  priceAdjustment: number;
  isDefault: boolean;
  isAvailable: boolean;
  sortOrder: number;
};

export type CreateMenuItemInput = Omit<MenuItem, 'id' | 'analytics' | 'createdAt' | 'updatedAt'>;
export type UpdateMenuItemInput = Partial<CreateMenuItemInput>;
export type CreateCategoryInput = Omit<MenuCategory, 'id' | 'createdAt' | 'updatedAt'>;
