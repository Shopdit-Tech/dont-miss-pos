'use client';

import { useState } from 'react';
import { Card, Tag, Button, Space, Typography, Empty, Segmented } from 'antd';
import { CheckOutlined, EyeOutlined, PlusOutlined } from '@ant-design/icons';
import { formatCurrency } from '@/lib/utils/currency';
import { OrderStatus } from '@/types/order';

const statusColors: Record<string, string> = {
  PLACED: 'blue', CONFIRMED: 'cyan', PREPARING: 'orange', READY: 'green', SERVED: 'purple',
};

const mockOrders = Array.from({ length: 12 }, (_, i) => ({
  id: `o${i}`,
  orderNumber: `ORD-${String(i + 1).padStart(3, '0')}`,
  table: `T${(i % 8) + 1}`,
  items: [
    { name: "DMTC M", qty: 1, price: 189 },
    ...(i % 2 === 0 ? [{ name: "Singha Beer", qty: 2, price: 180 }] : []),
  ],
  total: i % 2 === 0 ? 369 : 189,
  status: (['PLACED', 'PREPARING', 'READY', 'SERVED'] as OrderStatus[])[i % 4],
  time: `${(i * 3) + 1} min ago`,
}));

export default function StaffOrdersPage() {
  const [filter, setFilter] = useState<string>('active');

  const filtered = mockOrders.filter((o) => {
    if (filter === 'active') return !['SERVED', 'COMPLETED'].includes(o.status);
    if (filter === 'ready') return o.status === 'READY';
    return true;
  });

  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <Typography.Title level={4} className="!mb-0">Orders</Typography.Title>
        <Button type="primary" icon={<PlusOutlined />} size="small">New Order</Button>
      </div>

      <Segmented
        block
        value={filter}
        onChange={(v) => setFilter(v as string)}
        options={[
          { value: 'active', label: `Active (${mockOrders.filter((o) => !['SERVED', 'COMPLETED'].includes(o.status)).length})` },
          { value: 'ready', label: `Ready (${mockOrders.filter((o) => o.status === 'READY').length})` },
          { value: 'all', label: 'All' },
        ]}
        className="mb-4"
      />

      <div className="space-y-3">
        {filtered.map((order) => (
          <Card key={order.id} size="small" className="shadow-sm">
            <div className="flex items-center justify-between mb-2">
              <div>
                <Typography.Text strong>{order.orderNumber}</Typography.Text>
                <Tag className="ml-2">{order.table}</Tag>
              </div>
              <Tag color={statusColors[order.status]}>{order.status}</Tag>
            </div>
            <div className="text-sm text-gray-500 mb-2">
              {order.items.map((item, idx) => (
                <div key={idx}>{item.qty}x {item.name}</div>
              ))}
            </div>
            <div className="flex items-center justify-between">
              <Typography.Text type="secondary" className="text-xs">{order.time}</Typography.Text>
              <Space>
                <Typography.Text strong>{formatCurrency(order.total)}</Typography.Text>
                {order.status === 'READY' && (
                  <Button size="small" type="primary" icon={<CheckOutlined />}>Serve</Button>
                )}
                <Button size="small" icon={<EyeOutlined />} />
              </Space>
            </div>
          </Card>
        ))}
        {filtered.length === 0 && <Empty description="No orders" />}
      </div>
    </div>
  );
}
