'use client';

import { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { ShoppingCart } from 'lucide-react';
import { useCartStore, generateCartItemId } from '@/lib/stores/cartStore';
import { formatCurrency } from '@/lib/utils/currency';
import { MenuItem } from '@/types/menu';
import { OrderItemModifier } from '@/types/order';
import { useMenu } from '@/features/customer/hooks/useMenu';
import { MenuHeader } from '@/features/customer/components/MenuHeader';
import { CategoryTabs } from '@/features/customer/components/CategoryTabs';
import { MenuItemCard } from '@/features/customer/components/MenuItemCard';
import { ItemDetailModal } from '@/features/customer/components/ItemDetailModal';
import { PaperBackground } from '@/components/shared/PaperTexture';


export default function CustomerMenuPage() {
  const params = useParams();
  const router = useRouter();
  const merchantId = params.merchantId as string;
  const tableId = params.tableId as string;
  
  // For demo: use hardcoded org/merchant IDs until QR contains full path
  const orgId = 'demo-org';
  
  const { addItem, getItemCount, getSubtotal, setMerchantAndTable } = useCartStore();
  const { categories, items, isLoading } = useMenu(orgId, merchantId);
  
  const [activeCategory, setActiveCategory] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedItem, setSelectedItem] = useState<MenuItem | null>(null);

  useEffect(() => {
    setMerchantAndTable(merchantId, tableId);
  }, [merchantId, tableId, setMerchantAndTable]);

  useEffect(() => {
    if (categories.length > 0 && !activeCategory) {
      setActiveCategory(categories[0].id);
    }
  }, [categories, activeCategory]);

  const filteredItems = items.filter((item) => {
    const matchCategory = !activeCategory || item.categoryId === activeCategory;
    const matchSearch = !searchQuery ||
      (item.name.en && item.name.en.toLowerCase().includes(searchQuery.toLowerCase())) ||
      (item.name.th && item.name.th.includes(searchQuery));
    return matchCategory && matchSearch;
  });

  const handleAddToCart = (item: MenuItem, quantity = 1, modifiers: OrderItemModifier[] = [], notes = '') => {
    const cartItem = {
      id: generateCartItemId(item.id, modifiers),
      menuItemId: item.id,
      name: item.name.en || item.name.th,
      price: item.price,
      quantity,
      modifiers,
      notes,
      photo: item.photos && item.photos.length > 0 ? item.photos[0] : '',
    };
    addItem(cartItem);
  };

  const itemCount = getItemCount();

  if (isLoading) {
    return (
      <PaperBackground className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="font-handwritten text-2xl text-paper-brown animate-pulse">
            loading menu... ✨
          </div>
        </div>
      </PaperBackground>
    );
  }

  return (
    <PaperBackground className="min-h-screen pb-24">
      <MenuHeader
        merchantName="don't miss this saturday"
        tableId={tableId}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
      />

      <CategoryTabs
        categories={categories}
        activeCategory={activeCategory}
        onCategoryChange={setActiveCategory}
      />

      {/* Menu Items Grid */}
      <div className="px-3 py-4 space-y-3">
        <AnimatePresence mode="popLayout">
          {filteredItems.map((item, idx) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ delay: idx * 0.05 }}
            >
              <MenuItemCard
                item={item}
                onAddToCart={handleAddToCart}
                onClick={setSelectedItem}
              />
            </motion.div>
          ))}
        </AnimatePresence>

        {filteredItems.length === 0 && !isLoading && (
          <div className="text-center py-16 font-handwritten text-paper-brown/50 text-lg">
            {searchQuery ? (
              <>
                no items found for &quot;{searchQuery}&quot;... 🔍
                <button
                  onClick={() => setSearchQuery('')}
                  className="block mx-auto mt-3 text-paper-accent underline"
                >
                  clear search
                </button>
              </>
            ) : (
              'no menu items available... 🍽️'
            )}
          </div>
        )}
      </div>

      {/* Floating Cart Button */}
      {itemCount > 0 && (
        <motion.div
          initial={{ y: 100 }}
          animate={{ y: 0 }}
          className="fixed bottom-4 left-4 right-4 max-w-md mx-auto z-50"
        >
          <button
            onClick={() => router.push('/cart')}
            className="w-full flex items-center justify-between bg-paper-accent text-white rounded-2xl px-6 py-4 shadow-xl hover:bg-red-600 transition-colors active:scale-[0.98]"
          >
            <div className="flex items-center gap-3">
              <div className="relative">
                <ShoppingCart size={24} />
                <span className="absolute -top-2 -right-2 bg-white text-paper-accent text-xs font-bold w-5 h-5 rounded-full flex items-center justify-center">
                  {itemCount}
                </span>
              </div>
              <span className="font-handwritten text-lg">view order</span>
            </div>
            <span className="font-handwritten text-xl font-bold">
              {formatCurrency(getSubtotal())}
            </span>
          </button>
        </motion.div>
      )}

      {/* Item Detail Modal */}
      <ItemDetailModal
        item={selectedItem}
        isOpen={!!selectedItem}
        onClose={() => setSelectedItem(null)}
        onAddToCart={(item, quantity, modifiers, notes) => {
          handleAddToCart(item, quantity, modifiers, notes);
        }}
      />
    </PaperBackground>
  );
}
