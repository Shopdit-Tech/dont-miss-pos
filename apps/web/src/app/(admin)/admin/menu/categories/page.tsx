'use client';

import { useState } from 'react';
import { Card, Button, Typography, List, Switch, Modal, Form, Input, InputNumber, Tag, Space, message, Popconfirm } from 'antd';
import { PlusOutlined, EditOutlined, DeleteOutlined, HolderOutlined } from '@ant-design/icons';

const mockCategories = [
  { id: '1', name: 'Signatures', nameTh: 'จานหลัก', icon: '🔥', itemCount: 5, isActive: true, sortOrder: 0 },
  { id: '2', name: 'Sides', nameTh: 'ของทานเล่น', icon: '🍿', itemCount: 4, isActive: true, sortOrder: 1 },
  { id: '3', name: 'Beer', nameTh: 'เบียร์', icon: '🍺', itemCount: 2, isActive: true, sortOrder: 2 },
  { id: '4', name: 'Wine & Spirits', nameTh: 'ไวน์ & สุรา', icon: '🍷', itemCount: 5, isActive: true, sortOrder: 3 },
  { id: '5', name: 'Soft Drinks', nameTh: 'เครื่องดื่ม', icon: '💧', itemCount: 4, isActive: true, sortOrder: 4 },
];

export default function CategoriesPage() {
  const [editModal, setEditModal] = useState(false);
  const [editingCat, setEditingCat] = useState<typeof mockCategories[0] | null>(null);

  const handleEdit = (cat: typeof mockCategories[0]) => {
    setEditingCat(cat);
    setEditModal(true);
  };

  const handleAdd = () => {
    setEditingCat(null);
    setEditModal(true);
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <Typography.Title level={3} className="!mb-0">Menu Categories</Typography.Title>
        <Button type="primary" icon={<PlusOutlined />} onClick={handleAdd}>Add Category</Button>
      </div>

      <List
        dataSource={mockCategories}
        renderItem={(cat) => (
          <Card size="small" className="mb-2 hover:shadow-sm transition-shadow">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <HolderOutlined className="text-gray-300 cursor-grab" />
                <span className="text-2xl">{cat.icon}</span>
                <div>
                  <Typography.Text strong>{cat.name}</Typography.Text>
                  <div className="text-xs text-gray-400">{cat.nameTh}</div>
                </div>
                <Tag>{cat.itemCount} items</Tag>
              </div>
              <Space>
                <Switch checked={cat.isActive} size="small" />
                <Button size="small" icon={<EditOutlined />} onClick={() => handleEdit(cat)} />
                <Popconfirm title="Delete this category?">
                  <Button size="small" danger icon={<DeleteOutlined />} />
                </Popconfirm>
              </Space>
            </div>
          </Card>
        )}
      />

      <Modal
        open={editModal}
        onCancel={() => setEditModal(false)}
        title={editingCat ? 'Edit Category' : 'New Category'}
        onOk={() => { setEditModal(false); message.success('Category saved'); }}
      >
        <Form layout="vertical" initialValues={editingCat ?? {}}>
          <Form.Item label="Name (English)" name="name" rules={[{ required: true }]}>
            <Input placeholder="Category name" />
          </Form.Item>
          <Form.Item label="Name (Thai)" name="nameTh" rules={[{ required: true }]}>
            <Input placeholder="ชื่อหมวดหมู่" />
          </Form.Item>
          <Form.Item label="Icon (Emoji)" name="icon">
            <Input placeholder="🔥" className="w-20 text-center text-2xl" />
          </Form.Item>
          <Form.Item label="Sort Order" name="sortOrder">
            <InputNumber min={0} className="w-full" />
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
}
