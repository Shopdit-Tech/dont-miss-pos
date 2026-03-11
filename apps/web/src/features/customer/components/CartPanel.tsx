'use client';

import { Trash2, Plus, Minus } from 'lucide-react';
import { CartItem } from '@/types/order';
import { formatCurrency } from '@/lib/utils/currency';
import { DoodleCheckbox } from '@/components/shared/DoodleIcons';
import Image from 'next/image';

type CartPanelProps = {
  items: CartItem[];
  onUpdateQuantity: (itemId: string, quantity: number) => void;
  onRemoveItem: (itemId: string) => void;
  onUpdateNotes: (itemId: string, notes: string) => void;
};

export const CartPanel = ({ items, onUpdateQuantity, onRemoveItem }: CartPanelProps) => {
  if (items.length === 0) {
    return (
      <div className="text-center py-16">
        <div className="font-handwritten text-2xl text-paper-brown/50 mb-2">
          your order is empty... 📝
        </div>
        <p className="font-handwritten text-sm text-paper-brown/40">
          add some items to get started!
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {items.map((item) => {
        const modifierPrice = item.modifiers.reduce((sum, m) => sum + m.priceAdjustment, 0);
        const itemTotal = (item.price + modifierPrice) * item.quantity;

        return (
          <div
            key={item.id}
            className="bg-paper-warm border border-paper-line rounded-lg p-4 relative"
          >
            {/* Checkmark effect */}
            <div className="absolute top-2 left-2">
              <DoodleCheckbox checked={true} />
            </div>

            <div className="pl-8 flex gap-3">
              {/* Item photo */}
              {item.photo && (
                <div className="relative w-16 h-16 flex-shrink-0 bg-white p-1 rounded shadow-sm">
                  <Image
                    src={item.photo}
                    alt={item.name}
                    fill
                    className="object-cover rounded"
                    sizes="64px"
                  />
                </div>
              )}

              {/* Item details */}
              <div className="flex-1 min-w-0">
                <h3 className="font-handwritten text-lg text-paper-ink leading-tight">
                  {item.name}
                </h3>
                
                {item.modifiers.length > 0 && (
                  <div className="mt-1 space-y-0.5">
                    {item.modifiers.map((mod, idx) => (
                      <div key={idx} className="font-handwritten text-xs text-paper-brown/70">
                        + {mod.optionName}
                        {mod.priceAdjustment > 0 && (
                          <span className="ml-1">({formatCurrency(mod.priceAdjustment)})</span>
                        )}
                      </div>
                    ))}
                  </div>
                )}

                {item.notes && (
                  <div className="mt-1 font-handwritten text-xs text-paper-brown/60 italic">
                    &quot;{item.notes}&quot;
                  </div>
                )}

                {/* Quantity controls */}
                <div className="flex items-center justify-between mt-3">
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => onUpdateQuantity(item.id, item.quantity - 1)}
                      className="w-7 h-7 rounded-full border border-paper-line flex items-center justify-center hover:bg-paper-cream active:scale-90 transition-all"
                      aria-label="Decrease quantity"
                    >
                      <Minus size={14} className="text-paper-brown" />
                    </button>
                    <span className="font-handwritten text-lg text-paper-ink w-6 text-center">
                      {item.quantity}
                    </span>
                    <button
                      onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
                      className="w-7 h-7 rounded-full border border-paper-line flex items-center justify-center hover:bg-paper-cream active:scale-90 transition-all"
                      aria-label="Increase quantity"
                    >
                      <Plus size={14} className="text-paper-brown" />
                    </button>
                  </div>

                  <div className="flex items-center gap-3">
                    <span className="font-handwritten text-lg text-paper-accent font-bold">
                      ฿{itemTotal}
                    </span>
                    <button
                      onClick={() => onRemoveItem(item.id)}
                      className="w-7 h-7 rounded-full bg-red-100 text-paper-accent flex items-center justify-center hover:bg-red-200 active:scale-90 transition-all"
                      aria-label="Remove item"
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};
