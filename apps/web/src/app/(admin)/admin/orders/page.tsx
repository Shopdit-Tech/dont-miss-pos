'use client';

import { useState } from 'react';
import { Table, Tag, Button, Space, Input, Select, Typography, Badge, Tabs, Modal, Descriptions, Timeline } from 'antd';
import { SearchOutlined, EyeOutlined, PrinterOutlined, ReloadOutlined } from '@ant-design/icons';
import { formatCurrency } from '@/lib/utils/currency';
import { OrderStatus } from '@/types/order';

const statusColors: Record<OrderStatus, string> = {
  PLACED: 'blue', CONFIRMED: 'cyan', PREPARING: 'orange',
  READY: 'green', SERVED: 'purple', COMPLETED: 'default', CANCELLED: 'red',
};

const mockOrders = Array.from({ length: 20 }, (_, i) => ({
  key: String(i + 1),
  id: `ord-${i + 1}`,
  orderNumber: `ORD-${String(i + 1).padStart(3, '0')}`,
  tableName: `T${(i % 10) + 1}`,
  type: i % 3 === 0 ? 'TAKEAWAY' : 'DINE_IN',
  itemCount: Math.floor(Math.random() * 6) + 1,
  total: Math.floor(Math.random() * 2000) + 200,
  status: (['PLACED', 'CONFIRMED', 'PREPARING', 'READY', 'SERVED', 'COMPLETED'] as OrderStatus[])[i % 6],
  staffName: ['Beam', 'Fern', 'Korn'][i % 3],
  time: `${Math.floor(Math.random() * 30) + 1} min ago`,
}));

export default function OrdersPage() {
  const [selectedOrder, setSelectedOrder] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState('active');

  const columns = [
    { title: 'Order #', dataIndex: 'orderNumber', key: 'orderNumber', render: (t: string) => <Typography.Text strong>{t}</Typography.Text> },
    { title: 'Table', dataIndex: 'tableName', key: 'tableName' },
    { title: 'Type', dataIndex: 'type', key: 'type', render: (t: string) => <Tag>{t.replace('_', ' ')}</Tag> },
    { title: 'Items', dataIndex: 'itemCount', key: 'itemCount' },
    { title: 'Total', dataIndex: 'total', key: 'total', render: (v: number) => formatCurrency(v) },
    { title: 'Status', dataIndex: 'status', key: 'status', render: (s: OrderStatus) => <Tag color={statusColors[s]}>{s}</Tag> },
    { title: 'Staff', dataIndex: 'staffName', key: 'staffName' },
    { title: 'Time', dataIndex: 'time', key: 'time' },
    {
      title: 'Actions', key: 'actions',
      render: (_: unknown, record: typeof mockOrders[0]) => (
        <Space>
          <Button size="small" icon={<EyeOutlined />} onClick={() => setSelectedOrder(record.id)} />
          <Button size="small" icon={<PrinterOutlined />} />
        </Space>
      ),
    },
  ];

  const activeOrders = mockOrders.filter((o) => !['COMPLETED', 'CANCELLED'].includes(o.status));
  const completedOrders = mockOrders.filter((o) => ['COMPLETED', 'CANCELLED'].includes(o.status));

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <Typography.Title level={3} className="!mb-0">Orders</Typography.Title>
        <Space>
          <Input prefix={<SearchOutlined />} placeholder="Search orders..." className="w-64" />
          <Select defaultValue="all" className="w-32" options={[
            { value: 'all', label: 'All Status' },
            { value: 'PLACED', label: 'Placed' },
            { value: 'PREPARING', label: 'Preparing' },
            { value: 'READY', label: 'Ready' },
          ]} />
          <Button icon={<ReloadOutlined />}>Refresh</Button>
        </Space>
      </div>

      <Tabs activeKey={activeTab} onChange={setActiveTab} items={[
        {
          key: 'active',
          label: <Badge count={activeOrders.length} offset={[10, 0]}>Active Orders</Badge>,
          children: <Table columns={columns} dataSource={activeOrders} pagination={false} size="small" />,
        },
        {
          key: 'completed',
          label: 'Completed',
          children: <Table columns={columns} dataSource={completedOrders} pagination={{ pageSize: 10 }} size="small" />,
        },
      ]} />

      <Modal open={!!selectedOrder} onCancel={() => setSelectedOrder(null)} title="Order Details" footer={null} width={600}>
        <Descriptions bordered size="small" column={2} className="mb-4">
          <Descriptions.Item label="Order #">ORD-001</Descriptions.Item>
          <Descriptions.Item label="Table">T3</Descriptions.Item>
          <Descriptions.Item label="Status"><Tag color="orange">PREPARING</Tag></Descriptions.Item>
          <Descriptions.Item label="Total">{formatCurrency(890)}</Descriptions.Item>
        </Descriptions>
        <Typography.Text strong className="block mb-2">Status Timeline</Typography.Text>
        <Timeline items={[
          { color: 'blue', children: 'Order placed — 2 min ago' },
          { color: 'green', children: 'Confirmed — 1 min ago' },
          { color: 'orange', children: 'Preparing — just now' },
        ]} />
      </Modal>
    </div>
  );
}
