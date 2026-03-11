'use client';

import { useState } from 'react';
import { Table, Button, Tag, Typography, Space, Modal, Form, Input, Select, InputNumber, DatePicker, Switch, message } from 'antd';
import { PlusOutlined, EditOutlined, GiftOutlined } from '@ant-design/icons';

const mockPromos = [
  { key: '1', name: 'First Timer 10% Off', code: 'FIRST10', type: 'percentage', value: 10, status: 'active', used: 23, limit: 100, expires: '2026-04-30' },
  { key: '2', name: 'Happy Hour Beer', code: 'HAPPYBEER', type: 'fixed', value: 20, status: 'active', used: 56, limit: null, expires: '2026-05-31' },
  { key: '3', name: 'BOGO Chicken Wings', code: 'BOGO', type: 'bogo', value: 0, status: 'scheduled', used: 0, limit: 50, expires: '2026-04-15' },
  { key: '4', name: 'Weekend Special', code: 'SAT20', type: 'percentage', value: 20, status: 'expired', used: 89, limit: 100, expires: '2026-02-28' },
];

export default function PromotionsPage() {
  const [modal, setModal] = useState(false);

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <Typography.Title level={3} className="!mb-0">Promotions</Typography.Title>
        <Button type="primary" icon={<PlusOutlined />} onClick={() => setModal(true)}>Create Promotion</Button>
      </div>

      <Table dataSource={mockPromos} size="small" columns={[
        { title: 'Promotion', key: 'name', render: (_: unknown, r: typeof mockPromos[0]) => (
          <div><Typography.Text strong>{r.name}</Typography.Text><div className="text-xs text-gray-400"><GiftOutlined /> Code: {r.code}</div></div>
        )},
        { title: 'Type', dataIndex: 'type', key: 'type', render: (t: string) => <Tag>{t === 'percentage' ? '%' : t === 'fixed' ? '฿' : 'BOGO'}</Tag> },
        { title: 'Value', key: 'value', render: (_: unknown, r: typeof mockPromos[0]) => r.type === 'percentage' ? `${r.value}%` : r.type === 'fixed' ? `${r.value}฿` : 'Buy 1 Get 1' },
        { title: 'Status', dataIndex: 'status', key: 'status', render: (s: string) => <Tag color={s === 'active' ? 'green' : s === 'scheduled' ? 'blue' : 'default'}>{s}</Tag> },
        { title: 'Used', key: 'used', render: (_: unknown, r: typeof mockPromos[0]) => `${r.used}${r.limit ? `/${r.limit}` : ''}` },
        { title: 'Expires', dataIndex: 'expires', key: 'expires' },
        { title: 'Actions', key: 'actions', render: () => <Button size="small" icon={<EditOutlined />} /> },
      ]} />

      <Modal open={modal} onCancel={() => setModal(false)} title="Create Promotion" width={600} onOk={() => { setModal(false); message.success('Promotion created'); }}>
        <Form layout="vertical">
          <Form.Item label="Promotion Name" required><Input placeholder="e.g., First Timer 10% Off" /></Form.Item>
          <Form.Item label="Promo Code" required><Input placeholder="e.g., FIRST10" /></Form.Item>
          <Space className="w-full">
            <Form.Item label="Type"><Select className="w-40" options={[
              { value: 'percentage', label: 'Percentage Off' }, { value: 'fixed', label: 'Fixed Amount Off' },
              { value: 'bogo', label: 'Buy One Get One' },
            ]} /></Form.Item>
            <Form.Item label="Value"><InputNumber min={0} className="w-32" /></Form.Item>
          </Space>
          <Space className="w-full">
            <Form.Item label="Usage Limit"><InputNumber min={0} placeholder="Unlimited" className="w-40" /></Form.Item>
            <Form.Item label="Expiry Date"><DatePicker className="w-40" /></Form.Item>
          </Space>
          <Form.Item label="Auto-apply"><Switch /> <span className="ml-2 text-xs text-gray-400">Automatically apply without code entry</span></Form.Item>
        </Form>
      </Modal>
    </div>
  );
}
