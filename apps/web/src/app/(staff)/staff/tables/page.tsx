'use client';

import { Typography, Tag, Card, Button } from 'antd';
import { QrcodeOutlined, UserOutlined, ClockCircleOutlined } from '@ant-design/icons';
import clsx from 'clsx';
import { TableStatus } from '@/types/table';

const mockTables = Array.from({ length: 12 }, (_, i) => ({
  id: `t${i + 1}`,
  number: `T${i + 1}`,
  capacity: [2, 4, 4, 6, 2, 4, 8, 4, 2, 6, 4, 2][i],
  zone: i < 6 ? 'outdoor' : 'indoor',
  status: (['available', 'occupied', 'occupied', 'reserved', 'available', 'cleaning', 'occupied', 'available', 'occupied', 'available', 'reserved', 'available'] as TableStatus[])[i],
  customerCount: [0, 3, 2, 0, 0, 0, 6, 0, 1, 0, 0, 0][i],
  occupiedMinutes: [0, 45, 22, 0, 0, 5, 78, 0, 12, 0, 0, 0][i],
  orderId: i === 1 || i === 2 || i === 6 || i === 8 ? `ord-${i}` : null,
}));

const statusConfig: Record<TableStatus, { color: string; bg: string; label: string }> = {
  available: { color: '#52C41A', bg: 'bg-green-50 border-green-200', label: 'Available' },
  occupied: { color: '#FAAD14', bg: 'bg-yellow-50 border-yellow-200', label: 'Occupied' },
  reserved: { color: '#1890FF', bg: 'bg-blue-50 border-blue-200', label: 'Reserved' },
  cleaning: { color: '#8C8C8C', bg: 'bg-gray-50 border-gray-200', label: 'Cleaning' },
  blocked: { color: '#FF4D4F', bg: 'bg-red-50 border-red-200', label: 'Blocked' },
};

export default function StaffTablesPage() {
  const available = mockTables.filter((t) => t.status === 'available').length;
  const occupied = mockTables.filter((t) => t.status === 'occupied').length;

  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <Typography.Title level={4} className="!mb-0">Tables</Typography.Title>
        <div className="flex gap-2">
          <Tag color="green">{available} Free</Tag>
          <Tag color="orange">{occupied} Occupied</Tag>
        </div>
      </div>

      <div className="grid grid-cols-3 sm:grid-cols-4 gap-3">
        {mockTables.map((table) => {
          const config = statusConfig[table.status];
          return (
            <Card
              key={table.id}
              size="small"
              className={clsx('text-center cursor-pointer border-2 transition-all hover:shadow-md', config.bg)}
              bodyStyle={{ padding: '12px 8px' }}
            >
              <div className="text-2xl font-bold" style={{ color: config.color }}>{table.number}</div>
              <div className="text-xs text-gray-500 mt-1">
                <UserOutlined /> {table.capacity} seats
              </div>
              <Tag color={config.color} className="mt-2 text-xs">{config.label}</Tag>
              {table.status === 'occupied' && (
                <div className="text-xs text-gray-400 mt-1">
                  <ClockCircleOutlined /> {table.occupiedMinutes}m • {table.customerCount} pax
                </div>
              )}
              {table.status === 'available' && (
                <Button size="small" type="link" icon={<QrcodeOutlined />} className="mt-1 text-xs">
                  QR
                </Button>
              )}
            </Card>
          );
        })}
      </div>
    </div>
  );
}
