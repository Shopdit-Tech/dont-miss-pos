'use client';

import { MenuCategory } from '@/types/menu';

type CategoryTabsProps = {
  categories: MenuCategory[];
  activeCategory: string;
  onCategoryChange: (categoryId: string) => void;
};

export const CategoryTabs = ({ categories, activeCategory, onCategoryChange }: CategoryTabsProps) => {
  if (categories.length === 0) return null;

  return (
    <div className="flex overflow-x-auto gap-1 px-3 py-3 bg-paper-cream border-b border-paper-line sticky top-0 z-20 no-scrollbar">
      {categories.map((cat) => (
        <button
          key={cat.id}
          onClick={() => onCategoryChange(cat.id)}
          className={`flex-shrink-0 px-4 py-2.5 rounded-t-lg font-handwritten text-base whitespace-nowrap transition-all ${
            activeCategory === cat.id
              ? 'bg-paper-warm border border-b-0 border-paper-line text-paper-ink shadow-sm -mb-px relative'
              : 'text-paper-brown/60 hover:text-paper-ink hover:bg-paper-warm/30'
          }`}
        >
          <span className="mr-1.5">{cat.icon}</span>
          {cat.name.en || cat.name.th}
        </button>
      ))}
    </div>
  );
};
