'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { ArrowLeft, Send, MessageSquare } from 'lucide-react';
import { useCartStore } from '@/lib/stores/cartStore';
import { formatCurrency } from '@/lib/utils/currency';
import { PaperBackground } from '@/components/shared/PaperTexture';
import { DoodleDivider } from '@/components/shared/DoodleIcons';
import { CartPanel } from '@/features/customer/components/CartPanel';
import { OrderConfirmation } from '@/features/customer/components/OrderConfirmation';
import { createOrder } from '@/features/orders/services/order.service';
import { CreateOrderInput, OrderItem } from '@/types/order';

export default function CartPage() {
  const router = useRouter();
  const { 
    items, 
    updateQuantity, 
    removeItem, 
    getSubtotal, 
    specialInstructions, 
    setSpecialInstructions, 
    clearCart, 
    merchantId, 
    tableId 
  } = useCartStore();
  
  const [submitting, setSubmitting] = useState(false);
  const [orderId, setOrderId] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const subtotal = getSubtotal();
  const taxRate = 0; // 7% VAT if enabled
  const taxAmount = subtotal * taxRate;
  const serviceChargeRate = 0; // 10% service charge if enabled
  const serviceChargeAmount = subtotal * serviceChargeRate;
  const total = subtotal + taxAmount + serviceChargeAmount;

  const handleSubmitOrder = async () => {
    if (!merchantId || !tableId) {
      setError('Missing merchant or table information');
      return;
    }

    setSubmitting(true);
    setError(null);

    try {
      // Convert cart items to order items
      const orderItems: Omit<OrderItem, 'status' | 'cancelReason'>[] = items.map((item) => {
        const modifierTotal = item.modifiers.reduce((sum, m) => sum + m.priceAdjustment, 0);
        return {
          id: item.id,
          menuItemId: item.menuItemId,
          name: item.name,
          quantity: item.quantity,
          unitPrice: item.price,
          modifiers: item.modifiers,
          lineTotal: (item.price + modifierTotal) * item.quantity,
          stationId: 'default-station', // TODO: Map from menu item category
          notes: item.notes,
        };
      });

      const orderInput: CreateOrderInput = {
        organizationId: 'demo-org',
        merchantId,
        merchantName: "don't miss this saturday",
        tableId,
        tableName: `Table ${tableId}`,
        type: 'DINE_IN',
        items: orderItems,
        pricing: {
          subtotal,
          discountAmount: 0,
          discountType: null,
          discountCode: null,
          taxAmount,
          serviceChargeAmount,
          total,
          roundingAdjustment: 0,
        },
        customer: {
          id: null,
          name: null,
          phone: null,
        },
        specialInstructions,
      };

      const createdOrderId = await createOrder(orderInput);
      setOrderId(createdOrderId);
      clearCart();
    } catch (err) {
      console.error('Order creation error:', err);
      setError('Failed to place order. Please try again.');
      setSubmitting(false);
    }
  };

  // Show order confirmation if order was placed
  if (orderId) {
    return (
      <OrderConfirmation 
        orderId={orderId} 
        onClose={() => router.push(`/menu/${merchantId}/${tableId}`)}
      />
    );
  }

  // Empty cart state
  if (items.length === 0) {
    return (
      <PaperBackground className="min-h-screen flex flex-col items-center justify-center p-6 text-center">
        <span className="text-6xl mb-4">📝</span>
        <h2 className="font-handwritten text-3xl text-paper-ink mb-2">
          your order is empty
        </h2>
        <p className="font-handwritten text-lg text-paper-brown mb-6">
          go back and add some delicious items!
        </p>
        <button
          onClick={() => router.back()}
          className="bg-paper-accent text-white font-handwritten text-xl px-8 py-4 rounded-full shadow-lg hover:bg-red-600 active:scale-95 transition-all"
        >
          ← back to menu
        </button>
      </PaperBackground>
    );
  }

  return (
    <PaperBackground className="min-h-screen pb-48">
      {/* Header */}
      <div className="bg-paper-warm border-b-2 border-paper-line px-4 py-4 flex items-center gap-3 sticky top-0 z-20">
        <button 
          onClick={() => router.back()} 
          className="p-2 hover:bg-paper-cream rounded-full active:scale-90 transition-all"
          aria-label="Back to menu"
        >
          <ArrowLeft size={24} className="text-paper-ink" />
        </button>
        <div>
          <h1 className="font-handwritten text-2xl text-paper-ink leading-tight">
            your order
          </h1>
          <p className="font-handwritten text-sm text-paper-brown/60">
            table {tableId}
          </p>
        </div>
      </div>

      {/* Cart Items */}
      <div className="px-4 py-4">
        <CartPanel
          items={items}
          onUpdateQuantity={updateQuantity}
          onRemoveItem={removeItem}
          onUpdateNotes={() => {}} // Not implemented in CartPanel yet
        />
      </div>

      {/* Doodle divider */}
      <div className="px-4 my-4">
        <DoodleDivider />
      </div>

      {/* Special Instructions */}
      <div className="px-4 mb-4">
        <div className="bg-paper-warm border border-paper-line rounded-lg p-4">
          <div className="flex items-center gap-2 mb-2">
            <MessageSquare size={18} className="text-paper-brown" />
            <span className="font-handwritten text-lg text-paper-brown">
              special instructions
            </span>
          </div>
          <textarea
            value={specialInstructions}
            onChange={(e) => setSpecialInstructions(e.target.value)}
            placeholder="any allergies or special requests..."
            className="w-full bg-paper-cream border border-paper-line rounded-lg px-3 py-2 font-handwritten text-base text-paper-ink placeholder:text-paper-brown/40 resize-none focus:outline-none focus:ring-2 focus:ring-paper-accent/30"
            rows={3}
          />
        </div>
      </div>

      {/* Error message */}
      {error && (
        <div className="px-4 mb-4">
          <div className="bg-red-50 border-2 border-red-300 rounded-lg p-4">
            <p className="font-handwritten text-red-600 text-center">{error}</p>
          </div>
        </div>
      )}

      {/* Fixed Bottom Summary */}
      <div className="fixed bottom-0 left-0 right-0 max-w-md mx-auto bg-paper-warm border-t-2 border-paper-line p-4 z-50 shadow-2xl">
        <div className="space-y-2 mb-4">
          <div className="flex justify-between font-handwritten text-base text-paper-brown">
            <span>subtotal</span>
            <span>{formatCurrency(subtotal)}</span>
          </div>
          {taxAmount > 0 && (
            <div className="flex justify-between font-handwritten text-sm text-paper-brown/70">
              <span>VAT 7%</span>
              <span>{formatCurrency(taxAmount)}</span>
            </div>
          )}
          {serviceChargeAmount > 0 && (
            <div className="flex justify-between font-handwritten text-sm text-paper-brown/70">
              <span>service charge 10%</span>
              <span>{formatCurrency(serviceChargeAmount)}</span>
            </div>
          )}
          <div className="border-t-2 border-dashed border-paper-line pt-2" />
          <div className="flex justify-between font-handwritten text-2xl font-bold">
            <span className="text-paper-ink">total</span>
            <span className="text-paper-accent">{formatCurrency(total)}</span>
          </div>
        </div>
        
        <button
          onClick={handleSubmitOrder}
          disabled={submitting}
          className="w-full bg-paper-accent text-white font-handwritten text-xl py-4 rounded-2xl shadow-lg flex items-center justify-center gap-2 hover:bg-red-600 active:scale-[0.98] transition-all disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {submitting ? (
            <span className="animate-pulse">placing order... ⏳</span>
          ) : (
            <>
              <Send size={20} />
              place order
            </>
          )}
        </button>
        
        <p className="text-center font-handwritten text-xs text-paper-brown/50 mt-2">
          {items.length} {items.length === 1 ? 'item' : 'items'} in order
        </p>
      </div>
    </PaperBackground>
  );
}
