'use client';

import { Card, Row, Col, Statistic, Typography, Table, Tag, Divider, DatePicker } from 'antd';
import { DollarOutlined, ArrowUpOutlined, BankOutlined } from '@ant-design/icons';
import { formatCurrency } from '@/lib/utils/currency';

const plData = {
  revenue: { food: 61768, beverage: 118080, total: 179848 },
  cogs: { food: 23820, beverage: 62100, total: 85920 },
  grossProfit: 93928,
  grossMargin: 52.2,
  expenses: { rent: 21400, staff: 0, utilities: 0, other: 2500, total: 23900 },
  netProfit: 70028,
  netMargin: 38.9,
};

const recentTransactions = [
  { key: '1', date: '2026-03-15', desc: 'Sales - Sat 15 Mar', type: 'SALE', amount: 28450, category: 'Revenue' },
  { key: '2', date: '2026-03-15', desc: 'COGS - Sat 15 Mar', type: 'EXPENSE', amount: -14200, category: 'Cost of Goods' },
  { key: '3', date: '2026-03-14', desc: 'Stock Purchase - Beverages', type: 'PURCHASE', amount: -10080, category: 'Inventory' },
  { key: '4', date: '2026-03-10', desc: 'Rent - The Circle March', type: 'EXPENSE', amount: -21400, category: 'Rent' },
  { key: '5', date: '2026-03-08', desc: 'Sales - Sat 8 Mar', type: 'SALE', amount: 24300, category: 'Revenue' },
];

export default function AccountingOverviewPage() {
  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <Typography.Title level={3} className="!mb-0">Financial Overview</Typography.Title>
        <DatePicker picker="month" />
      </div>

      <Row gutter={[16, 16]} className="mb-6">
        <Col xs={24} sm={6}>
          <Card bordered={false} className="shadow-sm">
            <Statistic title="Revenue" value={plData.revenue.total} prefix={<DollarOutlined />} suffix="฿" valueStyle={{ color: '#52C41A' }} />
            <div className="mt-1 text-xs text-green-600"><ArrowUpOutlined /> 18% vs target</div>
          </Card>
        </Col>
        <Col xs={24} sm={6}>
          <Card bordered={false} className="shadow-sm">
            <Statistic title="COGS" value={plData.cogs.total} suffix="฿" valueStyle={{ color: '#FF4D4F' }} />
          </Card>
        </Col>
        <Col xs={24} sm={6}>
          <Card bordered={false} className="shadow-sm">
            <Statistic title="Gross Profit" value={plData.grossProfit} suffix="฿" valueStyle={{ color: '#1890FF' }} />
            <Tag color="blue" className="mt-1">{plData.grossMargin}% margin</Tag>
          </Card>
        </Col>
        <Col xs={24} sm={6}>
          <Card bordered={false} className="shadow-sm bg-green-50">
            <Statistic title="Net Profit" value={plData.netProfit} prefix={<BankOutlined />} suffix="฿" valueStyle={{ color: '#52C41A', fontWeight: 'bold' }} />
            <Tag color="green" className="mt-1">{plData.netMargin}% margin</Tag>
          </Card>
        </Col>
      </Row>

      <Row gutter={[16, 16]} className="mb-6">
        <Col xs={24} lg={12}>
          <Card title="P&L Summary" bordered={false} className="shadow-sm" size="small">
            <div className="space-y-2 text-sm">
              <div className="flex justify-between"><span>Food Revenue</span><span className="font-semibold">{formatCurrency(plData.revenue.food)}</span></div>
              <div className="flex justify-between"><span>Beverage Revenue</span><span className="font-semibold">{formatCurrency(plData.revenue.beverage)}</span></div>
              <Divider className="!my-2" />
              <div className="flex justify-between font-bold"><span>Total Revenue</span><span>{formatCurrency(plData.revenue.total)}</span></div>
              <div className="flex justify-between text-red-500"><span>Food COGS</span><span>-{formatCurrency(plData.cogs.food)}</span></div>
              <div className="flex justify-between text-red-500"><span>Beverage COGS</span><span>-{formatCurrency(plData.cogs.beverage)}</span></div>
              <Divider className="!my-2" />
              <div className="flex justify-between font-bold text-blue-600"><span>Gross Profit</span><span>{formatCurrency(plData.grossProfit)}</span></div>
              <div className="flex justify-between text-red-500"><span>Rent</span><span>-{formatCurrency(plData.expenses.rent)}</span></div>
              <div className="flex justify-between text-red-500"><span>Other Expenses</span><span>-{formatCurrency(plData.expenses.other)}</span></div>
              <Divider className="!my-2" />
              <div className="flex justify-between font-bold text-green-600 text-lg"><span>Net Profit</span><span>{formatCurrency(plData.netProfit)}</span></div>
            </div>
          </Card>
        </Col>
        <Col xs={24} lg={12}>
          <Card title="Revenue Split" bordered={false} className="shadow-sm" size="small">
            <div className="space-y-3">
              <div>
                <div className="flex justify-between text-sm mb-1"><span>Beverage (73%)</span><span>{formatCurrency(plData.revenue.beverage)}</span></div>
                <div className="w-full bg-gray-100 rounded-full h-4"><div className="bg-blue-500 h-4 rounded-full" style={{ width: '73%' }} /></div>
              </div>
              <div>
                <div className="flex justify-between text-sm mb-1"><span>Food (27%)</span><span>{formatCurrency(plData.revenue.food)}</span></div>
                <div className="w-full bg-gray-100 rounded-full h-4"><div className="bg-green-500 h-4 rounded-full" style={{ width: '27%' }} /></div>
              </div>
            </div>
          </Card>
        </Col>
      </Row>

      <Card title="Recent Transactions" bordered={false} className="shadow-sm">
        <Table dataSource={recentTransactions} pagination={{ pageSize: 10 }} size="small" columns={[
          { title: 'Date', dataIndex: 'date', key: 'date' },
          { title: 'Description', dataIndex: 'desc', key: 'desc' },
          { title: 'Category', dataIndex: 'category', key: 'category', render: (c: string) => <Tag>{c}</Tag> },
          { title: 'Type', dataIndex: 'type', key: 'type', render: (t: string) => <Tag color={t === 'SALE' ? 'green' : 'red'}>{t}</Tag> },
          { title: 'Amount', dataIndex: 'amount', key: 'amount', render: (v: number) => (
            <Typography.Text style={{ color: v >= 0 ? '#52C41A' : '#FF4D4F' }} strong>{v >= 0 ? '+' : ''}{formatCurrency(Math.abs(v))}</Typography.Text>
          )},
        ]} />
      </Card>
    </div>
  );
}
