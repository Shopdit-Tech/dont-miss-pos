'use client';

import { Card, Row, Col, Statistic, Typography, DatePicker, Select, Table, Tag } from 'antd';
import { ArrowUpOutlined, DollarOutlined, ShoppingCartOutlined, TeamOutlined } from '@ant-design/icons';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from 'recharts';
import { formatCurrency } from '@/lib/utils/currency';

const dailyData = Array.from({ length: 8 }, (_, i) => ({
  date: `Sat ${i + 1}`,
  revenue: Math.floor(Math.random() * 15000) + 15000,
  orders: Math.floor(Math.random() * 30) + 30,
  customers: Math.floor(Math.random() * 20) + 30,
}));

const topItems = [
  { key: '1', name: 'Singha Beer 490ml', orders: 245, revenue: 22050, margin: 39 },
  { key: '2', name: "DMTC S (6 pcs)", orders: 156, revenue: 23244, margin: 72 },
  { key: '3', name: "DMTC M (8 pcs)", orders: 98, revenue: 18522, margin: 71 },
  { key: '4', name: 'Pop Chicken', orders: 89, revenue: 9701, margin: 81 },
  { key: '5', name: 'Grilled Pork Neck', orders: 67, revenue: 13333, margin: 62 },
];

export default function SalesAnalyticsPage() {
  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <Typography.Title level={3} className="!mb-0">Sales Analytics</Typography.Title>
        <div className="flex gap-2">
          <DatePicker.RangePicker />
          <Select defaultValue="weekly" options={[
            { value: 'daily', label: 'Daily' },
            { value: 'weekly', label: 'Weekly' },
            { value: 'monthly', label: 'Monthly' },
          ]} />
        </div>
      </div>

      <Row gutter={[16, 16]} className="mb-6">
        <Col xs={24} sm={6}>
          <Card bordered={false} className="shadow-sm">
            <Statistic title="Total Revenue" value={228400} prefix={<DollarOutlined />} suffix="฿" valueStyle={{ color: '#52C41A' }} />
            <div className="mt-1 text-xs text-green-600"><ArrowUpOutlined /> 18% vs last period</div>
          </Card>
        </Col>
        <Col xs={24} sm={6}>
          <Card bordered={false} className="shadow-sm"><Statistic title="Total Orders" value={376} prefix={<ShoppingCartOutlined />} /></Card>
        </Col>
        <Col xs={24} sm={6}>
          <Card bordered={false} className="shadow-sm"><Statistic title="Avg Ticket" value={607} suffix="฿" /></Card>
        </Col>
        <Col xs={24} sm={6}>
          <Card bordered={false} className="shadow-sm"><Statistic title="Customers" value={312} prefix={<TeamOutlined />} /></Card>
        </Col>
      </Row>

      <Row gutter={[16, 16]} className="mb-6">
        <Col xs={24} lg={14}>
          <Card title="Revenue Trend" bordered={false} className="shadow-sm">
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={dailyData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="date" />
                <YAxis />
                <Tooltip formatter={(v: number) => formatCurrency(v)} />
                <Line type="monotone" dataKey="revenue" stroke="#1890FF" strokeWidth={2} dot={{ r: 4 }} />
              </LineChart>
            </ResponsiveContainer>
          </Card>
        </Col>
        <Col xs={24} lg={10}>
          <Card title="Orders by Day" bordered={false} className="shadow-sm">
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={dailyData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="date" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="orders" fill="#722ED1" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </Card>
        </Col>
      </Row>

      <Card title="Top Selling Items" bordered={false} className="shadow-sm">
        <Table dataSource={topItems} pagination={false} size="small" columns={[
          { title: '#', key: 'rank', render: (_: unknown, __: unknown, i: number) => i + 1, width: 40 },
          { title: 'Item', dataIndex: 'name', key: 'name', render: (t: string) => <Typography.Text strong>{t}</Typography.Text> },
          { title: 'Orders', dataIndex: 'orders', key: 'orders', sorter: (a: typeof topItems[0], b: typeof topItems[0]) => a.orders - b.orders },
          { title: 'Revenue', dataIndex: 'revenue', key: 'revenue', render: (v: number) => formatCurrency(v) },
          { title: 'Margin', dataIndex: 'margin', key: 'margin', render: (v: number) => <Tag color={v >= 60 ? 'green' : 'orange'}>{v}%</Tag> },
        ]} />
      </Card>
    </div>
  );
}
