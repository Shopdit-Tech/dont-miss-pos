'use client';

import { Card, Col, Row, Statistic, Tag, List, Typography, Badge } from 'antd';
import { ShoppingCartOutlined, DollarOutlined, ClockCircleOutlined, CheckCircleOutlined } from '@ant-design/icons';
import { formatCurrency } from '@/lib/utils/currency';

const pendingOrders = [
  { id: '1', orderNumber: 'ORD-001', table: 'T3', items: 3, total: 547, status: 'PREPARING', time: '3 min' },
  { id: '2', orderNumber: 'ORD-002', table: 'T7', items: 2, total: 280, status: 'READY', time: '1 min' },
  { id: '3', orderNumber: 'ORD-003', table: 'T1', items: 5, total: 1290, status: 'PLACED', time: 'just now' },
];

const statusColors: Record<string, string> = {
  PLACED: 'blue', PREPARING: 'orange', READY: 'green', SERVED: 'purple',
};

export default function StaffDashboardPage() {
  return (
    <div>
      <Typography.Title level={4} className="!mb-4">Today&apos;s Overview</Typography.Title>
      <Row gutter={[12, 12]} className="mb-4">
        <Col span={12}>
          <Card size="small" bordered={false} className="shadow-sm">
            <Statistic title="Active Orders" value={8} prefix={<ShoppingCartOutlined />} valueStyle={{ fontSize: 28 }} />
          </Card>
        </Col>
        <Col span={12}>
          <Card size="small" bordered={false} className="shadow-sm">
            <Statistic title="Revenue" value={18450} prefix={<DollarOutlined />} suffix="฿" valueStyle={{ fontSize: 28, color: '#52C41A' }} />
          </Card>
        </Col>
        <Col span={12}>
          <Card size="small" bordered={false} className="shadow-sm">
            <Statistic title="Avg Wait" value={8} suffix="min" prefix={<ClockCircleOutlined />} valueStyle={{ fontSize: 28 }} />
          </Card>
        </Col>
        <Col span={12}>
          <Card size="small" bordered={false} className="shadow-sm">
            <Statistic title="Completed" value={32} prefix={<CheckCircleOutlined />} valueStyle={{ fontSize: 28, color: '#722ED1' }} />
          </Card>
        </Col>
      </Row>

      <Card title={<Badge count={3} offset={[15, 0]}>Pending Orders</Badge>} size="small" className="shadow-sm">
        <List
          dataSource={pendingOrders}
          renderItem={(order) => (
            <List.Item
              extra={<Tag color={statusColors[order.status]}>{order.status}</Tag>}
            >
              <List.Item.Meta
                title={<span className="font-semibold">{order.orderNumber} — {order.table}</span>}
                description={`${order.items} items • ${formatCurrency(order.total)} • ${order.time}`}
              />
            </List.Item>
          )}
        />
      </Card>
    </div>
  );
}
