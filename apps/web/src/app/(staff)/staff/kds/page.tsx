'use client';

import { useState, useEffect } from 'react';
import { Typography, Tag, Button, Select, Badge, Space } from 'antd';
import { CheckOutlined, ClockCircleOutlined, WarningOutlined } from '@ant-design/icons';
import clsx from 'clsx';
import { Order, OrderItemStatus } from '@/types/order';

const mockKdsOrders: Order[] = Array.from({ length: 8 }, (_, i) => ({
  id: `kds-${i}`,
  orderNumber: `ORD-${String(i + 1).padStart(3, '0')}`,
  organizationId: 'org1',
  merchantId: 'm1',
  merchantName: 'DMTS',
  eventId: null,
  tableId: `t${i + 1}`,
  tableName: `T${i + 1}`,
  type: 'DINE_IN' as const,
  status: (['CONFIRMED', 'PREPARING', 'PREPARING', 'CONFIRMED', 'PREPARING', 'CONFIRMED', 'PREPARING', 'PREPARING'] as const)[i],
  items: [
    { id: `item-${i}-1`, menuItemId: 'i1', name: "DMTC M (8 pcs)", quantity: i % 3 === 0 ? 2 : 1, unitPrice: 189, modifiers: [], lineTotal: 189, status: (['PENDING', 'PREPARING', 'READY', 'PENDING', 'PREPARING', 'PENDING', 'PREPARING', 'READY'] as OrderItemStatus[])[i], stationId: 'kitchen', notes: i === 2 ? 'Extra crispy please' : '', cancelReason: null },
    ...(i % 2 === 0 ? [{ id: `item-${i}-2`, menuItemId: 'i4', name: "Pop Chicken", quantity: 1, unitPrice: 109, modifiers: [], lineTotal: 109, status: 'PENDING' as OrderItemStatus, stationId: 'kitchen', notes: '', cancelReason: null }] : []),
  ],
  pricing: { subtotal: 298, discountAmount: 0, discountType: null, discountCode: null, taxAmount: 0, serviceChargeAmount: 0, total: 298, roundingAdjustment: 0 },
  customer: { id: null, name: null, phone: null },
  staffId: null,
  staffName: null,
  statusHistory: [],
  specialInstructions: i === 1 ? 'Allergic to peanuts' : '',
  createdAt: { toDate: () => new Date(Date.now() - (i * 3 + 2) * 60000) } as never,
  updatedAt: { toDate: () => new Date() } as never,
  completedAt: null,
}));

const getMinutesSince = (order: Order): number => {
  try {
    const created = (order.createdAt as { toDate: () => Date }).toDate();
    return Math.floor((Date.now() - created.getTime()) / 60000);
  } catch {
    return 0;
  }
};

const getUrgencyClass = (minutes: number): string => {
  if (minutes >= 15) return 'status-overdue';
  if (minutes >= 10) return 'status-preparing';
  if (minutes >= 5) return 'status-new';
  return 'status-new';
};

const getUrgencyColor = (minutes: number): string => {
  if (minutes >= 15) return '#ff4d4f';
  if (minutes >= 10) return '#faad14';
  return '#52c41a';
};

export default function KDSPage() {
  const [orders, setOrders] = useState(mockKdsOrders);
  const [station, setStation] = useState<string>('all');
  const [, setNow] = useState(Date.now());

  useEffect(() => {
    const timer = setInterval(() => setNow(Date.now()), 30000);
    return () => clearInterval(timer);
  }, []);

  const handleBumpItem = (orderId: string, itemId: string) => {
    setOrders((prev) =>
      prev.map((order) => {
        if (order.id !== orderId) return order;
        const updatedItems = order.items.map((item) =>
          item.id === itemId ? { ...item, status: 'READY' as OrderItemStatus } : item
        );
        const allReady = updatedItems.every((item) => item.status === 'READY');
        return { ...order, items: updatedItems, status: allReady ? 'READY' as const : order.status };
      })
    );
  };

  const handleBumpOrder = (orderId: string) => {
    setOrders((prev) =>
      prev.map((order) =>
        order.id === orderId
          ? { ...order, status: 'READY' as const, items: order.items.map((i) => ({ ...i, status: 'READY' as OrderItemStatus })) }
          : order
      )
    );
  };

  const activeOrders = orders.filter((o) => o.status !== 'READY' && o.status !== 'COMPLETED');
  const readyOrders = orders.filter((o) => o.status === 'READY');

  return (
    <div className="kds-theme min-h-screen p-4">
      <div className="flex items-center justify-between mb-4">
        <Typography.Title level={3} className="!text-white !mb-0">
          🔥 Kitchen Display
        </Typography.Title>
        <Space>
          <Select
            value={station}
            onChange={setStation}
            className="w-32"
            options={[
              { value: 'all', label: 'All Stations' },
              { value: 'kitchen', label: 'Kitchen' },
              { value: 'bar', label: 'Bar' },
            ]}
          />
          <Badge count={activeOrders.length} className="mr-2">
            <Tag color="red" className="text-base px-3 py-1">Active</Tag>
          </Badge>
          <Badge count={readyOrders.length}>
            <Tag color="green" className="text-base px-3 py-1">Ready</Tag>
          </Badge>
        </Space>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3">
        {activeOrders.map((order) => {
          const minutes = getMinutesSince(order);
          return (
            <div key={order.id} className={clsx('kds-card', getUrgencyClass(minutes))}>
              <div className="flex items-center justify-between mb-3">
                <div>
                  <span className="text-xl font-bold">{order.orderNumber}</span>
                  <span className="ml-2 text-gray-400">• {order.tableName}</span>
                </div>
                <div className="flex items-center gap-1" style={{ color: getUrgencyColor(minutes) }}>
                  <ClockCircleOutlined />
                  <span className="font-bold">{minutes}m</span>
                  {minutes >= 15 && <WarningOutlined className="animate-pulse" />}
                </div>
              </div>

              {order.specialInstructions && (
                <div className="bg-red-900/50 text-red-300 px-3 py-1 rounded text-sm mb-3 flex items-center gap-1">
                  <WarningOutlined /> {order.specialInstructions}
                </div>
              )}

              <div className="space-y-2">
                {order.items.map((item) => (
                  <div
                    key={item.id}
                    className={clsx(
                      'flex items-center justify-between p-2 rounded',
                      item.status === 'READY' ? 'bg-green-900/30 line-through opacity-60' : 'bg-white/5'
                    )}
                  >
                    <div>
                      <span className="font-semibold">
                        {item.quantity > 1 && <span className="text-yellow-400 mr-1">{item.quantity}x</span>}
                        {item.name}
                      </span>
                      {item.notes && <div className="text-xs text-yellow-300 mt-0.5">📝 {item.notes}</div>}
                    </div>
                    {item.status !== 'READY' ? (
                      <Button
                        size="small"
                        type="primary"
                        icon={<CheckOutlined />}
                        onClick={() => handleBumpItem(order.id, item.id)}
                        className="bg-green-600 border-green-600"
                      >
                        Done
                      </Button>
                    ) : (
                      <Tag color="green">✓</Tag>
                    )}
                  </div>
                ))}
              </div>

              <Button
                block
                type="primary"
                size="large"
                icon={<CheckOutlined />}
                onClick={() => handleBumpOrder(order.id)}
                className="mt-3 bg-green-600 border-green-600 hover:bg-green-700 text-lg font-bold"
              >
                BUMP ORDER
              </Button>
            </div>
          );
        })}
      </div>

      {readyOrders.length > 0 && (
        <div className="mt-6">
          <Typography.Title level={4} className="!text-green-400 !mb-3">
            ✅ Ready to Serve ({readyOrders.length})
          </Typography.Title>
          <div className="flex flex-wrap gap-3">
            {readyOrders.map((order) => (
              <Tag key={order.id} color="green" className="text-lg px-4 py-2">
                {order.orderNumber} — {order.tableName}
              </Tag>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
