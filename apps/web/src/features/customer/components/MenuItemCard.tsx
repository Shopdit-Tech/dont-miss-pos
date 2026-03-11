'use client';

import { Plus, Star, Flame, Leaf, Wine } from 'lucide-react';
import { MenuItem } from '@/types/menu';
import { TapeDoodle } from '@/components/shared/DoodleIcons';
import Image from 'next/image';

type MenuItemCardProps = {
  item: MenuItem;
  onAddToCart: (item: MenuItem) => void;
  onClick: (item: MenuItem) => void;
};

const SpicyIndicator = ({ level }: { level: number }) => {
  if (level === 0) return null;
  return (
    <span className="inline-flex gap-0.5">
      {Array.from({ length: level }, (_, i) => (
        <Flame key={i} size={12} className="text-paper-accent fill-paper-accent" />
      ))}
    </span>
  );
};

const DietaryBadges = ({ item }: { item: MenuItem }) => (
  <div className="flex items-center gap-1.5 flex-wrap">
    {item.dietary.containsAlcohol && (
      <span className="inline-flex items-center gap-0.5 text-[10px] bg-purple-100 text-purple-700 px-1.5 py-0.5 rounded-full font-handwritten">
        <Wine size={10} /> alcohol
      </span>
    )}
    {item.dietary.isVegetarian && (
      <span className="inline-flex items-center gap-0.5 text-[10px] bg-green-100 text-green-700 px-1.5 py-0.5 rounded-full font-handwritten">
        <Leaf size={10} /> veggie
      </span>
    )}
    {item.dietary.spicyLevel > 0 && <SpicyIndicator level={item.dietary.spicyLevel} />}
  </div>
);

export const MenuItemCard = ({ item, onAddToCart, onClick }: MenuItemCardProps) => {
  const hasPhoto = item.photos && item.photos.length > 0;

  return (
    <div
      onClick={() => onClick(item)}
      className="paper-card p-0 overflow-hidden cursor-pointer active:scale-[0.98] transition-transform"
    >
      {/* Polaroid-style photo if available */}
      {hasPhoto && (
        <div className="relative bg-white p-2 pb-3">
          <TapeDoodle className="top-1 left-1/2 -translate-x-1/2" />
          <div className="relative aspect-[4/3] bg-paper-cream rounded">
            <Image
              src={item.photos[0]}
              alt={item.name.en || item.name.th}
              fill
              className="object-cover rounded transform rotate-0.5"
              sizes="(max-width: 768px) 100vw, 50vw"
            />
          </div>
          <div className="text-center mt-1 font-handwritten text-xs text-paper-brown/60 transform -rotate-0.5">
            ~ {item.name.en || item.name.th} ~
          </div>
        </div>
      )}

      {/* Content */}
      <div className="p-4">
        <div className="flex justify-between items-start gap-3">
          <div className="flex-1">
            <div className="flex items-center gap-2 flex-wrap">
              <h3 className="font-handwritten text-xl text-paper-ink leading-tight">
                {item.name.en || item.name.th}
              </h3>
              {item.tags.includes('popular') && (
                <span className="inline-flex items-center gap-0.5 text-[10px] bg-paper-highlight px-2 py-0.5 rounded-full font-handwritten">
                  <Star size={10} className="fill-yellow-500 text-yellow-500" /> popular
                </span>
              )}
              {item.tags.includes('signature') && (
                <span className="inline-flex items-center gap-0.5 text-[10px] bg-red-100 text-paper-accent px-2 py-0.5 rounded-full font-handwritten">
                  ⭐ signature
                </span>
              )}
            </div>
            
            <p className="font-handwritten text-sm text-paper-brown mt-1.5 leading-snug">
              {item.description.en || item.description.th}
            </p>
            
            <div className="flex items-center gap-2 mt-2">
              <DietaryBadges item={item} />
              {item.prepTime > 5 && (
                <span className="text-xs text-paper-brown/50 font-handwritten">
                  ~{item.prepTime} min
                </span>
              )}
            </div>
          </div>

          <div className="flex flex-col items-end gap-2">
            <span className="font-handwritten text-xl text-paper-accent font-bold whitespace-nowrap">
              ฿{item.price}
            </span>
            <button
              onClick={(e) => {
                e.stopPropagation();
                onAddToCart(item);
              }}
              className="w-10 h-10 rounded-full bg-paper-accent text-white flex items-center justify-center shadow-md hover:bg-red-600 active:scale-90 transition-all"
              aria-label={`Add ${item.name.en} to cart`}
            >
              <Plus size={20} strokeWidth={2.5} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
