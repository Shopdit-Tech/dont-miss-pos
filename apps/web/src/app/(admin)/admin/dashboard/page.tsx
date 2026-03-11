'use client';

import { Card, Col, Row, Statistic, Typography, Table, Tag, Progress } from 'antd';
import {
  ArrowUpOutlined,
  ArrowDownOutlined,
  ShoppingCartOutlined,
  DollarOutlined,
  TeamOutlined,
} from '@ant-design/icons';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { formatCurrency } from '@/lib/utils/currency';

const hourlyData = [
  { hour: '10:00', revenue: 2400 }, { hour: '11:00', revenue: 1800 },
  { hour: '12:00', revenue: 4200 }, { hour: '13:00', revenue: 3800 },
  { hour: '14:00', revenue: 2900 }, { hour: '15:00', revenue: 3200 },
  { hour: '16:00', revenue: 4800 }, { hour: '17:00', revenue: 5200 },
  { hour: '18:00', revenue: 7800 }, { hour: '19:00', revenue: 9200 },
  { hour: '20:00', revenue: 8500 }, { hour: '21:00', revenue: 6300 },
];

const categoryData = [
  { name: 'Beer', value: 35, color: '#1890FF' },
  { name: 'Spirits', value: 25, color: '#722ED1' },
  { name: 'Wine', value: 13, color: '#EB2F96' },
  { name: 'Food', value: 20, color: '#52C41A' },
  { name: 'Mixers', value: 7, color: '#FAAD14' },
];

const recentOrders = [
  { key: '1', order: 'ORD-001', table: 'T3', items: 4, total: 890, status: 'PREPARING', time: '2 min ago' },
  { key: '2', order: 'ORD-002', table: 'T7', items: 2, total: 380, status: 'READY', time: '5 min ago' },
  { key: '3', order: 'ORD-003', table: 'T1', items: 6, total: 1490, status: 'SERVED', time: '8 min ago' },
  { key: '4', order: 'ORD-004', table: 'T5', items: 3, total: 650, status: 'PLACED', time: '1 min ago' },
  { key: '5', order: 'ORD-005', table: 'T2', items: 5, total: 1200, status: 'COMPLETED', time: '15 min ago' },
];

const statusColors: Record<string, string> = {
  PLACED: 'blue', CONFIRMED: 'cyan', PREPARING: 'orange',
  READY: 'green', SERVED: 'purple', COMPLETED: 'default', CANCELLED: 'red',
};

const columns = [
  { title: 'Order', dataIndex: 'order', key: 'order', render: (t: string) => <Typography.Text strong>{t}</Typography.Text> },
  { title: 'Table', dataIndex: 'table', key: 'table' },
  { title: 'Items', dataIndex: 'items', key: 'items' },
  { title: 'Total', dataIndex: 'total', key: 'total', render: (v: number) => formatCurrency(v) },
  { title: 'Status', dataIndex: 'status', key: 'status', render: (s: string) => <Tag color={statusColors[s]}>{s}</Tag> },
  { title: 'Time', dataIndex: 'time', key: 'time' },
];

export default function AdminDashboardPage() {
  return (
    <div>
      <Typography.Title level={3} className="!mb-6">Dashboard</Typography.Title>

      <Row gutter={[16, 16]} className="mb-6">
        <Col xs={24} sm={12} lg={6}>
          <Card bordered={false} className="shadow-sm">
            <Statistic
              title="Today's Revenue"
              value={28450}
              prefix={<DollarOutlined />}
              suffix="฿"
              valueStyle={{ color: '#52C41A' }}
            />
            <div className="mt-2 text-xs text-green-600">
              <ArrowUpOutlined /> 12% vs last Saturday
            </div>
          </Card>
        </Col>
        <Col xs={24} sm={12} lg={6}>
          <Card bordered={false} className="shadow-sm">
            <Statistic
              title="Orders"
              value={47}
              prefix={<ShoppingCartOutlined />}
            />
            <div className="mt-2 text-xs text-green-600">
              <ArrowUpOutlined /> 8% vs target
            </div>
          </Card>
        </Col>
        <Col xs={24} sm={12} lg={6}>
          <Card bordered={false} className="shadow-sm">
            <Statistic
              title="Avg. Ticket Size"
              value={605}
              prefix={<DollarOutlined />}
              suffix="฿"
            />
            <div className="mt-2 text-xs text-red-500">
              <ArrowDownOutlined /> 3% vs target
            </div>
          </Card>
        </Col>
        <Col xs={24} sm={12} lg={6}>
          <Card bordered={false} className="shadow-sm">
            <Statistic
              title="Customers"
              value={38}
              prefix={<TeamOutlined />}
            />
            <Progress percent={95} size="small" className="mt-2" format={() => '38/40 target'} />
          </Card>
        </Col>
      </Row>

      <Row gutter={[16, 16]} className="mb-6">
        <Col xs={24} lg={16}>
          <Card title="Revenue by Hour" bordered={false} className="shadow-sm">
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={hourlyData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="hour" />
                <YAxis />
                <Tooltip formatter={(value: number) => formatCurrency(value)} />
                <Bar dataKey="revenue" fill="#1890FF" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </Card>
        </Col>
        <Col xs={24} lg={8}>
          <Card title="Sales by Category" bordered={false} className="shadow-sm">
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie data={categoryData} cx="50%" cy="50%" innerRadius={60} outerRadius={100} dataKey="value" label={({ name, value }) => `${name} ${value}%`}>
                  {categoryData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </Card>
        </Col>
      </Row>

      <Card title="Recent Orders" bordered={false} className="shadow-sm"
        extra={<Typography.Link href="/admin/orders">View All</Typography.Link>}>
        <Table columns={columns} dataSource={recentOrders} pagination={false} size="small" />
      </Card>
    </div>
  );
}
