'use client';

import { useState } from 'react';
import { Table, Tag, Typography, Input, Select, Button, Card, Space, Progress, Modal, InputNumber, Form, message, Statistic, Row, Col } from 'antd';
import { SearchOutlined, PlusOutlined, WarningOutlined, EditOutlined, HistoryOutlined } from '@ant-design/icons';
import { formatCurrency } from '@/lib/utils/currency';

const mockInventory = [
  { key: '1', name: 'เบียร์สิงห์ 490ml', sku: 'BEV-001', category: 'beverage', unit: 'กระป๋อง', currentStock: 18, minStock: 10, reorderPoint: 12, costPerUnit: 55, location: 'bar', status: 'ok' },
  { key: '2', name: 'Snowy Weizen 490ml', sku: 'BEV-002', category: 'beverage', unit: 'กระป๋อง', currentStock: 3, minStock: 4, reorderPoint: 6, costPerUnit: 75, location: 'bar', status: 'low' },
  { key: '3', name: 'Regency 700ml', sku: 'BEV-003', category: 'beverage', unit: 'ขวด', currentStock: 2, minStock: 1, reorderPoint: 2, costPerUnit: 950, location: 'bar', status: 'reorder' },
  { key: '4', name: 'ปีกกลางไก่', sku: 'RAW-001', category: 'raw_ingredient', unit: 'kg', currentStock: 5, minStock: 3, reorderPoint: 4, costPerUnit: 120, location: 'kitchen', status: 'ok' },
  { key: '5', name: 'น้ำมันทอด', sku: 'RAW-002', category: 'raw_ingredient', unit: 'ขวด', currentStock: 2, minStock: 1, reorderPoint: 2, costPerUnit: 85, location: 'kitchen', status: 'reorder' },
  { key: '6', name: 'โค้ก/สไปร์ท', sku: 'BEV-004', category: 'beverage', unit: 'กระป๋อง', currentStock: 20, minStock: 12, reorderPoint: 15, costPerUnit: 15, location: 'bar', status: 'ok' },
  { key: '7', name: 'โซดา 325ml', sku: 'BEV-005', category: 'beverage', unit: 'ขวด', currentStock: 8, minStock: 10, reorderPoint: 12, costPerUnit: 12, location: 'bar', status: 'low' },
  { key: '8', name: 'น้ำแข็ง', sku: 'CON-001', category: 'consumable', unit: 'ถัง', currentStock: 6, minStock: 4, reorderPoint: 5, costPerUnit: 5, location: 'bar', status: 'ok' },
];

const getStockStatus = (current: number, min: number, reorder: number) => {
  if (current <= min) return { color: 'red', text: 'Critical' };
  if (current <= reorder) return { color: 'orange', text: 'Low' };
  return { color: 'green', text: 'OK' };
};

export default function StockPage() {
  const [adjustModal, setAdjustModal] = useState(false);
  const [search, setSearch] = useState('');

  const lowStockCount = mockInventory.filter((i) => i.status !== 'ok').length;
  const totalValue = mockInventory.reduce((s, i) => s + i.currentStock * i.costPerUnit, 0);

  const columns = [
    {
      title: 'Item', key: 'name', render: (_: unknown, r: typeof mockInventory[0]) => (
        <div>
          <Typography.Text strong>{r.name}</Typography.Text>
          <div className="text-xs text-gray-400">{r.sku} • {r.location}</div>
        </div>
      ),
    },
    { title: 'Category', dataIndex: 'category', key: 'category', render: (c: string) => <Tag>{c.replace('_', ' ')}</Tag> },
    {
      title: 'Stock', key: 'stock', render: (_: unknown, r: typeof mockInventory[0]) => {
        const pct = Math.min(100, (r.currentStock / (r.reorderPoint * 2)) * 100);
        const status = getStockStatus(r.currentStock, r.minStock, r.reorderPoint);
        return (
          <div className="w-32">
            <div className="flex justify-between text-xs mb-1">
              <span className="font-semibold">{r.currentStock} {r.unit}</span>
              <Tag color={status.color} className="text-xs">{status.text}</Tag>
            </div>
            <Progress percent={pct} size="small" showInfo={false} strokeColor={status.color === 'red' ? '#ff4d4f' : status.color === 'orange' ? '#faad14' : '#52c41a'} />
          </div>
        );
      },
    },
    { title: 'Min', dataIndex: 'minStock', key: 'minStock' },
    { title: 'Reorder', dataIndex: 'reorderPoint', key: 'reorderPoint' },
    { title: 'Unit Cost', dataIndex: 'costPerUnit', key: 'costPerUnit', render: (v: number) => formatCurrency(v) },
    { title: 'Value', key: 'value', render: (_: unknown, r: typeof mockInventory[0]) => formatCurrency(r.currentStock * r.costPerUnit) },
    {
      title: 'Actions', key: 'actions', render: () => (
        <Space size="small">
          <Button size="small" icon={<EditOutlined />} onClick={() => setAdjustModal(true)}>Adjust</Button>
          <Button size="small" icon={<HistoryOutlined />} />
        </Space>
      ),
    },
  ];

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <Typography.Title level={3} className="!mb-0">Stock Levels</Typography.Title>
        <Button type="primary" icon={<PlusOutlined />}>Add Item</Button>
      </div>

      <Row gutter={[16, 16]} className="mb-4">
        <Col xs={24} sm={8}>
          <Card size="small"><Statistic title="Total Items" value={mockInventory.length} /></Card>
        </Col>
        <Col xs={24} sm={8}>
          <Card size="small"><Statistic title="Low Stock Alerts" value={lowStockCount} prefix={<WarningOutlined />} valueStyle={{ color: lowStockCount > 0 ? '#ff4d4f' : '#52c41a' }} /></Card>
        </Col>
        <Col xs={24} sm={8}>
          <Card size="small"><Statistic title="Total Inventory Value" value={totalValue} suffix="฿" /></Card>
        </Col>
      </Row>

      <Card size="small" className="mb-4">
        <Space>
          <Input prefix={<SearchOutlined />} placeholder="Search inventory..." value={search} onChange={(e) => setSearch(e.target.value)} className="w-64" />
          <Select defaultValue="all" className="w-40" options={[
            { value: 'all', label: 'All' }, { value: 'low', label: 'Low Stock' },
            { value: 'beverage', label: 'Beverages' }, { value: 'raw_ingredient', label: 'Raw Ingredients' },
          ]} />
        </Space>
      </Card>

      <Table columns={columns} dataSource={mockInventory} size="small" pagination={false} />

      <Modal open={adjustModal} onCancel={() => setAdjustModal(false)} title="Adjust Stock" onOk={() => { setAdjustModal(false); message.success('Stock adjusted'); }}>
        <Form layout="vertical">
          <Form.Item label="Adjustment Type" required>
            <Select options={[
              { value: 'add', label: 'Add Stock (Received)' },
              { value: 'remove', label: 'Remove Stock (Waste/Damage)' },
              { value: 'set', label: 'Set Stock (Physical Count)' },
            ]} />
          </Form.Item>
          <Form.Item label="Quantity" required><InputNumber className="w-full" min={0} /></Form.Item>
          <Form.Item label="Reason" required>
            <Select options={[
              { value: 'purchase_received', label: 'Purchase Received' },
              { value: 'waste_spoilage', label: 'Waste - Spoilage' },
              { value: 'waste_damage', label: 'Waste - Damage' },
              { value: 'stock_take_adjustment', label: 'Stock Take Adjustment' },
              { value: 'manual_adjustment', label: 'Manual Adjustment' },
            ]} />
          </Form.Item>
          <Form.Item label="Notes"><Input.TextArea rows={2} /></Form.Item>
        </Form>
      </Modal>
    </div>
  );
}
