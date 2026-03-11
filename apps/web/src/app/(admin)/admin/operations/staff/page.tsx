'use client';

import { useState } from 'react';
import { Table, Button, Tag, Typography, Space, Modal, Form, Input, Select, Avatar, Switch, message } from 'antd';
import { PlusOutlined, EditOutlined, UserOutlined } from '@ant-design/icons';

const mockStaff = [
  { key: '1', name: 'Gdrom (Boss)', role: 'super_admin', email: 'gdrom@dmts.com', phone: '081-xxx-xxxx', status: true, shifts: 8 },
  { key: '2', name: 'Fern', role: 'cashier', email: 'fern@dmts.com', phone: '082-xxx-xxxx', status: true, shifts: 8 },
  { key: '3', name: 'Chef Korn', role: 'kitchen', email: 'korn@dmts.com', phone: '083-xxx-xxxx', status: true, shifts: 8 },
  { key: '4', name: 'Beam', role: 'floor_staff', email: 'beam@dmts.com', phone: '084-xxx-xxxx', status: true, shifts: 6 },
];

const roleColors: Record<string, string> = {
  super_admin: 'red', merchant_owner: 'purple', manager: 'blue',
  cashier: 'green', kitchen: 'orange', floor_staff: 'cyan',
};

export default function StaffPage() {
  const [modal, setModal] = useState(false);

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <Typography.Title level={3} className="!mb-0">Staff Management</Typography.Title>
        <Button type="primary" icon={<PlusOutlined />} onClick={() => setModal(true)}>Add Staff</Button>
      </div>

      <Table dataSource={mockStaff} size="small" columns={[
        { title: 'Staff', key: 'name', render: (_: unknown, r: typeof mockStaff[0]) => (
          <Space><Avatar icon={<UserOutlined />} className="bg-brand-primary" /><div><Typography.Text strong>{r.name}</Typography.Text><div className="text-xs text-gray-400">{r.email}</div></div></Space>
        )},
        { title: 'Role', dataIndex: 'role', key: 'role', render: (r: string) => <Tag color={roleColors[r]}>{r.replace('_', ' ').toUpperCase()}</Tag> },
        { title: 'Phone', dataIndex: 'phone', key: 'phone' },
        { title: 'Shifts', dataIndex: 'shifts', key: 'shifts', render: (v: number) => `${v} this month` },
        { title: 'Active', dataIndex: 'status', key: 'status', render: (v: boolean) => <Switch checked={v} size="small" /> },
        { title: 'Actions', key: 'actions', render: () => <Button size="small" icon={<EditOutlined />} /> },
      ]} />

      <Modal open={modal} onCancel={() => setModal(false)} title="Add Staff Member" onOk={() => { setModal(false); message.success('Staff added'); }}>
        <Form layout="vertical">
          <Form.Item label="Full Name" required><Input placeholder="Staff name" /></Form.Item>
          <Form.Item label="Email" required><Input type="email" placeholder="email@dmts.com" /></Form.Item>
          <Form.Item label="Phone"><Input placeholder="08x-xxx-xxxx" /></Form.Item>
          <Form.Item label="Role" required>
            <Select options={[
              { value: 'manager', label: 'Manager' }, { value: 'cashier', label: 'Cashier' },
              { value: 'kitchen', label: 'Kitchen Staff' }, { value: 'floor_staff', label: 'Floor Staff' },
            ]} />
          </Form.Item>
          <Form.Item label="PIN Code"><Input.Password placeholder="4-6 digit PIN" maxLength={6} /></Form.Item>
        </Form>
      </Modal>
    </div>
  );
}
