'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Minus, Plus, Flame, Leaf, Wine } from 'lucide-react';
import { MenuItem } from '@/types/menu';
import { OrderItemModifier } from '@/types/order';
import Image from 'next/image';

type ItemDetailModalProps = {
  item: MenuItem | null;
  isOpen: boolean;
  onClose: () => void;
  onAddToCart: (item: MenuItem, quantity: number, modifiers: OrderItemModifier[], notes: string) => void;
};

export const ItemDetailModal = ({ item, isOpen, onClose, onAddToCart }: ItemDetailModalProps) => {
  const [quantity, setQuantity] = useState(1);
  const [selectedModifiers, setSelectedModifiers] = useState<OrderItemModifier[]>([]);
  const [notes, setNotes] = useState('');

  if (!item) return null;

  const handleAddToCart = () => {
    onAddToCart(item, quantity, selectedModifiers, notes);
    setQuantity(1);
    setSelectedModifiers([]);
    setNotes('');
    onClose();
  };

  const totalPrice = item.price + selectedModifiers.reduce((sum, m) => sum + m.priceAdjustment, 0);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-black/40 z-50 flex items-end justify-center"
          onClick={onClose}
        >
          <motion.div
            initial={{ y: '100%' }}
            animate={{ y: 0 }}
            exit={{ y: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            className="bg-paper-warm rounded-t-3xl w-full max-w-md max-h-[85vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Handle bar */}
            <div className="sticky top-0 bg-paper-warm pt-3 pb-2 px-6 border-b border-paper-line/50 z-10">
              <div className="w-12 h-1 bg-paper-line rounded-full mx-auto mb-3" />
              <button
                onClick={onClose}
                className="absolute top-4 right-4 w-8 h-8 rounded-full bg-paper-cream flex items-center justify-center hover:bg-paper-line/30 transition-colors"
                aria-label="Close"
              >
                <X size={18} className="text-paper-brown" />
              </button>
            </div>

            <div className="p-6">
              {/* Photo */}
              {item.photos && item.photos.length > 0 && (
                <div className="relative aspect-video bg-paper-cream rounded-lg overflow-hidden mb-4 border-4 border-white shadow-md">
                  <Image
                    src={item.photos[0]}
                    alt={item.name.en || item.name.th}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, 50vw"
                  />
                </div>
              )}

              {/* Title and Description */}
              <h2 className="font-handwritten text-3xl text-paper-ink mb-2">
                {item.name.en || item.name.th}
              </h2>
              
              <p className="font-handwritten text-base text-paper-brown mb-3 leading-relaxed">
                {item.description.en || item.description.th}
              </p>

              {/* Dietary info */}
              <div className="flex items-center gap-3 mb-4 flex-wrap">
                {item.dietary.containsAlcohol && (
                  <span className="inline-flex items-center gap-1 text-xs bg-purple-100 text-purple-700 px-2 py-1 rounded-full font-handwritten">
                    <Wine size={12} /> contains alcohol
                  </span>
                )}
                {item.dietary.isVegetarian && (
                  <span className="inline-flex items-center gap-1 text-xs bg-green-100 text-green-700 px-2 py-1 rounded-full font-handwritten">
                    <Leaf size={12} /> vegetarian
                  </span>
                )}
                {item.dietary.spicyLevel > 0 && (
                  <span className="inline-flex items-center gap-1 text-xs bg-red-100 text-paper-accent px-2 py-1 rounded-full font-handwritten">
                    {Array.from({ length: item.dietary.spicyLevel }, (_, i) => (
                      <Flame key={i} size={12} className="fill-current" />
                    ))}
                    spicy level {item.dietary.spicyLevel}
                  </span>
                )}
                <span className="text-xs text-paper-brown/50 font-handwritten">
                  ~{item.prepTime} min prep
                </span>
              </div>

              {/* Special instructions */}
              <div className="mb-4">
                <label className="block font-handwritten text-sm text-paper-brown mb-2">
                  special requests (optional)
                </label>
                <textarea
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="e.g., no onions, extra spicy..."
                  rows={2}
                  className="w-full bg-paper-cream border border-paper-line rounded-lg px-3 py-2 font-handwritten text-sm text-paper-ink placeholder:text-paper-brown/40 focus:outline-none focus:ring-2 focus:ring-paper-accent/30 resize-none"
                />
              </div>

              {/* Quantity selector */}
              <div className="flex items-center justify-between mb-6 pb-4 border-b border-dashed border-paper-line">
                <span className="font-handwritten text-lg text-paper-brown">quantity</span>
                <div className="flex items-center gap-3">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    disabled={quantity <= 1}
                    className="w-9 h-9 rounded-full border-2 border-paper-ink/20 flex items-center justify-center hover:bg-paper-cream disabled:opacity-30 disabled:cursor-not-allowed transition-all active:scale-90"
                  >
                    <Minus size={18} className="text-paper-ink" />
                  </button>
                  <span className="font-handwritten text-2xl text-paper-ink w-8 text-center">
                    {quantity}
                  </span>
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="w-9 h-9 rounded-full border-2 border-paper-ink/20 flex items-center justify-center hover:bg-paper-cream transition-all active:scale-90"
                  >
                    <Plus size={18} className="text-paper-ink" />
                  </button>
                </div>
              </div>

              {/* Add to cart button */}
              <div className="flex items-center justify-between">
                <div>
                  <div className="font-handwritten text-sm text-paper-brown/60">total</div>
                  <div className="font-handwritten text-3xl text-paper-accent font-bold">
                    ฿{totalPrice * quantity}
                  </div>
                </div>
                <button
                  onClick={handleAddToCart}
                  className="bg-paper-accent text-white font-handwritten text-lg px-8 py-3 rounded-full shadow-lg hover:bg-red-600 active:scale-95 transition-all"
                >
                  + add to order
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
