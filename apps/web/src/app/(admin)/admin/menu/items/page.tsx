'use client';

import { useState } from 'react';
import { Table, Button, Tag, Space, Typography, Input, Select, Switch, Modal, Form, InputNumber, Upload, message, Card, Popconfirm } from 'antd';
import { PlusOutlined, EditOutlined, DeleteOutlined, SearchOutlined, StopOutlined } from '@ant-design/icons';
import { formatCurrency } from '@/lib/utils/currency';

const mockMenuItems = [
  { key: '1', id: 'i1', name: "Don't Miss This Chicken S", nameEn: 'DMTC S (6 pcs)', category: 'Signatures', price: 149, costPrice: 42, margin: 72, prepTime: 12, status: true, soldOut: false, orders: 156 },
  { key: '2', id: 'i2', name: "Don't Miss This Chicken M", nameEn: 'DMTC M (8 pcs)', category: 'Signatures', price: 189, costPrice: 54, margin: 71, prepTime: 12, status: true, soldOut: false, orders: 98 },
  { key: '3', id: 'i3', name: "Don't Miss This Chicken L", nameEn: 'DMTC L (10 pcs)', category: 'Signatures', price: 229, costPrice: 66, margin: 71, prepTime: 15, status: true, soldOut: false, orders: 45 },
  { key: '4', id: 'i4', name: 'คอหมูย่าง + แจ่ว', nameEn: 'Grilled Pork Neck', category: 'Signatures', price: 199, costPrice: 76, margin: 62, prepTime: 15, status: true, soldOut: false, orders: 67 },
  { key: '5', id: 'i5', name: 'Snowy Crispy Chicken', nameEn: 'Snowy Crispy Chicken', category: 'Signatures', price: 169, costPrice: 60, margin: 64, prepTime: 12, status: true, soldOut: false, orders: 34 },
  { key: '6', id: 'i6', name: 'Pop Chicken', nameEn: 'Pop Chicken', category: 'Sides', price: 109, costPrice: 21, margin: 81, prepTime: 8, status: true, soldOut: false, orders: 89 },
  { key: '7', id: 'i7', name: 'Ebi Roll กุ้ง', nameEn: 'Ebi Roll', category: 'Sides', price: 149, costPrice: 57, margin: 61, prepTime: 10, status: true, soldOut: false, orders: 56 },
  { key: '8', id: 'i8', name: 'เบียร์สิงห์ 490ml', nameEn: 'Singha Beer 490ml', category: 'Beer', price: 90, costPrice: 55, margin: 39, prepTime: 1, status: true, soldOut: false, orders: 245 },
  { key: '9', id: 'i9', name: 'Snowy Weizen 490ml', nameEn: 'Snowy Weizen 490ml', category: 'Beer', price: 110, costPrice: 75, margin: 32, prepTime: 1, status: true, soldOut: false, orders: 45 },
  { key: '10', id: 'i10', name: 'Regency 700ml', nameEn: 'Regency 700ml', category: 'Wine & Spirits', price: 1490, costPrice: 950, margin: 36, prepTime: 2, status: true, soldOut: false, orders: 12 },
];

export default function MenuItemsPage() {
  const [editModal, setEditModal] = useState(false);
  const [search, setSearch] = useState('');

  const filtered = mockMenuItems.filter((item) =>
    item.name.toLowerCase().includes(search.toLowerCase()) ||
    item.nameEn.toLowerCase().includes(search.toLowerCase())
  );

  const columns = [
    {
      title: 'Item', key: 'name', render: (_: unknown, r: typeof mockMenuItems[0]) => (
        <div>
          <Typography.Text strong>{r.nameEn}</Typography.Text>
          <div className="text-xs text-gray-400">{r.name}</div>
        </div>
      ),
    },
    { title: 'Category', dataIndex: 'category', key: 'category', render: (c: string) => <Tag>{c}</Tag>, filters: [
      { text: 'Signatures', value: 'Signatures' }, { text: 'Sides', value: 'Sides' },
      { text: 'Beer', value: 'Beer' }, { text: 'Wine & Spirits', value: 'Wine & Spirits' },
    ], onFilter: (value: unknown, record: typeof mockMenuItems[0]) => record.category === value },
    { title: 'Price', dataIndex: 'price', key: 'price', render: (v: number) => formatCurrency(v), sorter: (a: typeof mockMenuItems[0], b: typeof mockMenuItems[0]) => a.price - b.price },
    { title: 'Cost', dataIndex: 'costPrice', key: 'costPrice', render: (v: number) => formatCurrency(v) },
    { title: 'Margin', dataIndex: 'margin', key: 'margin', render: (v: number) => <Tag color={v >= 60 ? 'green' : v >= 40 ? 'orange' : 'red'}>{v}%</Tag>, sorter: (a: typeof mockMenuItems[0], b: typeof mockMenuItems[0]) => a.margin - b.margin },
    { title: 'Prep', dataIndex: 'prepTime', key: 'prepTime', render: (v: number) => `${v} min` },
    { title: 'Orders', dataIndex: 'orders', key: 'orders', sorter: (a: typeof mockMenuItems[0], b: typeof mockMenuItems[0]) => a.orders - b.orders },
    { title: 'Active', dataIndex: 'status', key: 'status', render: (v: boolean) => <Switch checked={v} size="small" /> },
    { title: '86', key: 'soldOut', render: (_: unknown, r: typeof mockMenuItems[0]) => <Switch checked={r.soldOut} size="small" checkedChildren={<StopOutlined />} /> },
    {
      title: 'Actions', key: 'actions', render: () => (
        <Space size="small">
          <Button size="small" icon={<EditOutlined />} onClick={() => setEditModal(true)} />
          <Popconfirm title="Delete this item?"><Button size="small" danger icon={<DeleteOutlined />} /></Popconfirm>
        </Space>
      ),
    },
  ];

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <Typography.Title level={3} className="!mb-0">Menu Items</Typography.Title>
        <Button type="primary" icon={<PlusOutlined />} onClick={() => setEditModal(true)}>Add Item</Button>
      </div>

      <Card className="mb-4" size="small">
        <Space>
          <Input prefix={<SearchOutlined />} placeholder="Search items..." value={search} onChange={(e) => setSearch(e.target.value)} className="w-64" />
          <Select defaultValue="all" className="w-40" options={[
            { value: 'all', label: 'All Categories' },
            { value: 'Signatures', label: 'Signatures' },
            { value: 'Sides', label: 'Sides' },
            { value: 'Beer', label: 'Beer' },
            { value: 'Wine & Spirits', label: 'Wine & Spirits' },
          ]} />
        </Space>
      </Card>

      <Table columns={columns} dataSource={filtered} size="small" pagination={{ pageSize: 20 }}
        summary={() => (
          <Table.Summary.Row>
            <Table.Summary.Cell index={0} colSpan={2}><Typography.Text strong>Total: {filtered.length} items</Typography.Text></Table.Summary.Cell>
            <Table.Summary.Cell index={2}><Typography.Text strong>{formatCurrency(filtered.reduce((s, i) => s + i.price, 0) / filtered.length)} avg</Typography.Text></Table.Summary.Cell>
            <Table.Summary.Cell index={3} colSpan={2}><Typography.Text strong>{Math.round(filtered.reduce((s, i) => s + i.margin, 0) / filtered.length)}% avg margin</Typography.Text></Table.Summary.Cell>
            <Table.Summary.Cell index={5} colSpan={5} />
          </Table.Summary.Row>
        )}
      />

      <Modal open={editModal} onCancel={() => setEditModal(false)} title="Menu Item" width={720} footer={[
        <Button key="cancel" onClick={() => setEditModal(false)}>Cancel</Button>,
        <Button key="save" type="primary" onClick={() => { setEditModal(false); message.success('Item saved'); }}>Save</Button>,
      ]}>
        <Form layout="vertical">
          <Form.Item label="Name (Thai)" required><Input placeholder="ชื่อเมนูภาษาไทย" /></Form.Item>
          <Form.Item label="Name (English)" required><Input placeholder="Menu item name in English" /></Form.Item>
          <Form.Item label="Description"><Input.TextArea rows={2} placeholder="Description..." /></Form.Item>
          <Space className="w-full" size="large">
            <Form.Item label="Selling Price (฿)" required><InputNumber min={0} className="w-full" /></Form.Item>
            <Form.Item label="Cost Price (฿)" required><InputNumber min={0} className="w-full" /></Form.Item>
            <Form.Item label="Prep Time (min)"><InputNumber min={0} className="w-full" /></Form.Item>
          </Space>
          <Form.Item label="Category" required>
            <Select placeholder="Select category" options={[
              { value: '1', label: 'Signatures' }, { value: '2', label: 'Sides' },
              { value: '3', label: 'Beer' }, { value: '4', label: 'Wine & Spirits' },
              { value: '5', label: 'Soft Drinks' },
            ]} />
          </Form.Item>
          <Form.Item label="Photos"><Upload listType="picture-card"><div><PlusOutlined /><div className="mt-1 text-xs">Upload</div></div></Upload></Form.Item>
          <Form.Item label="Tags">
            <Select mode="tags" placeholder="Add tags" options={[
              { value: 'signature', label: 'Signature' }, { value: 'popular', label: 'Popular' },
              { value: 'spicy', label: 'Spicy' }, { value: 'new', label: 'New' },
            ]} />
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
}
