'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { DoodleStamp } from '@/components/shared/DoodleIcons';
import { OrderStatus } from '@/types/order';
import { useOrderTracking } from '@/features/customer/hooks/useOrderTracking';

type OrderConfirmationProps = {
  orderId: string;
  onClose?: () => void;
};

const statusIcons: Record<OrderStatus, string> = {
  PLACED: '📝',
  CONFIRMED: '✅',
  PREPARING: '👨‍🍳',
  READY: '🔔',
  SERVED: '🍽️',
  COMPLETED: '✨',
  CANCELLED: '❌',
};

const statusLabels: Record<OrderStatus, string> = {
  PLACED: 'order received',
  CONFIRMED: 'confirmed',
  PREPARING: 'cooking...',
  READY: 'ready to serve!',
  SERVED: 'served',
  COMPLETED: 'completed',
  CANCELLED: 'cancelled',
};

export const OrderConfirmation = ({ orderId, onClose }: OrderConfirmationProps) => {
  const { order, isLoading } = useOrderTracking(orderId);
  const [showStamp, setShowStamp] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setShowStamp(true), 300);
    return () => clearTimeout(timer);
  }, []);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-paper-cream flex items-center justify-center p-4">
        <div className="font-handwritten text-2xl text-paper-brown animate-pulse">
          loading order... ✨
        </div>
      </div>
    );
  }

  if (!order) {
    return (
      <div className="min-h-screen bg-paper-cream flex items-center justify-center p-4">
        <div className="text-center">
          <div className="font-handwritten text-2xl text-paper-brown mb-2">
            order not found... 🤔
          </div>
          {onClose && (
            <button
              onClick={onClose}
              className="font-handwritten text-paper-accent underline mt-4"
            >
              back to menu
            </button>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-paper-cream p-4">
      <div className="max-w-md mx-auto">
        {/* Stamp animation */}
        <motion.div
          initial={{ scale: 0, rotate: -45 }}
          animate={{ scale: 1, rotate: -3 }}
          transition={{ type: 'spring', damping: 10, stiffness: 100 }}
          className="flex justify-center mt-8 mb-6"
        >
          {showStamp && <DoodleStamp text="ORDER RECEIVED" className="scale-125" />}
        </motion.div>

        {/* Order number */}
        <div className="text-center mb-8">
          <div className="font-handwritten text-sm text-paper-brown/60 mb-1">
            order number
          </div>
          <div className="font-handwritten text-4xl text-paper-ink font-bold">
            {order.orderNumber}
          </div>
        </div>

        {/* Status tracker */}
        <div className="bg-paper-warm border-2 border-paper-line rounded-xl p-6 mb-6">
          <div className="font-handwritten text-xl text-paper-ink mb-4 text-center">
            order status
          </div>
          
          <div className="space-y-3">
            {(['PLACED', 'CONFIRMED', 'PREPARING', 'READY'] as OrderStatus[]).map((status, idx) => {
              const isActive = order.status === status;
              const isPassed = ['PLACED', 'CONFIRMED', 'PREPARING', 'READY'].indexOf(order.status) > idx;
              
              return (
                <motion.div
                  key={status}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.1 }}
                  className={`flex items-center gap-3 p-3 rounded-lg transition-colors ${
                    isActive
                      ? 'bg-paper-accent/10 border-2 border-paper-accent'
                      : isPassed
                      ? 'bg-green-50 border-2 border-green-300'
                      : 'bg-paper-cream/50 border border-paper-line'
                  }`}
                >
                  <div className="text-2xl">{statusIcons[status]}</div>
                  <div className="flex-1">
                    <div className={`font-handwritten text-lg ${
                      isActive ? 'text-paper-accent font-bold' : 'text-paper-brown'
                    }`}>
                      {statusLabels[status]}
                    </div>
                  </div>
                  {isActive && (
                    <motion.div
                      animate={{ scale: [1, 1.2, 1] }}
                      transition={{ repeat: Infinity, duration: 1.5 }}
                      className="w-3 h-3 bg-paper-accent rounded-full"
                    />
                  )}
                  {isPassed && (
                    <div className="text-green-600">✓</div>
                  )}
                </motion.div>
              );
            })}
          </div>

          {order.status === 'READY' && (
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              className="mt-6 p-4 bg-green-100 border-2 border-green-400 rounded-lg text-center"
            >
              <div className="font-handwritten text-xl text-green-700 font-bold">
                🎉 your order is ready!
              </div>
              <div className="font-handwritten text-sm text-green-600 mt-1">
                please let our staff know
              </div>
            </motion.div>
          )}
        </div>

        {/* Order summary */}
        <div className="bg-paper-warm border border-paper-line rounded-xl p-6 mb-6">
          <div className="font-handwritten text-lg text-paper-ink mb-3">
            order summary
          </div>
          <div className="space-y-2">
            {order.items.map((item, idx) => (
              <div key={idx} className="flex justify-between font-handwritten text-sm">
                <span className="text-paper-brown">
                  {item.quantity}x {item.name}
                </span>
                <span className="text-paper-ink">฿{item.unitPrice * item.quantity}</span>
              </div>
            ))}
          </div>
          <div className="border-t border-dashed border-paper-line mt-3 pt-3 flex justify-between">
            <span className="font-handwritten text-lg text-paper-brown">total</span>
            <span className="font-handwritten text-2xl text-paper-accent font-bold">
              ฿{order.pricing.total}
            </span>
          </div>
        </div>

        {/* Actions */}
        <div className="text-center space-y-3">
          <div className="font-handwritten text-sm text-paper-brown/60">
            thank you for your order! 💝
          </div>
          {onClose && (
            <button
              onClick={onClose}
              className="font-handwritten text-paper-accent underline text-lg"
            >
              back to menu
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
