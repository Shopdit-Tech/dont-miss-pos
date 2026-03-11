'use client';

import { Layout, Menu, Typography, Badge } from 'antd';
import {
  DashboardOutlined,
  ShoppingCartOutlined,
  TableOutlined,
  FireOutlined,
  DollarOutlined,
  BellOutlined,
} from '@ant-design/icons';
import { useRouter, usePathname } from 'next/navigation';

const { Header, Content } = Layout;

const navItems = [
  { key: '/staff/dashboard', icon: <DashboardOutlined />, label: 'Dashboard' },
  { key: '/staff/orders', icon: <ShoppingCartOutlined />, label: 'Orders' },
  { key: '/staff/tables', icon: <TableOutlined />, label: 'Tables' },
  { key: '/staff/cashier', icon: <DollarOutlined />, label: 'Cashier' },
  { key: '/staff/kds', icon: <FireOutlined />, label: 'Kitchen' },
];

export default function StaffLayout({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();

  return (
    <Layout className="min-h-screen staff-theme">
      <Header className="!bg-white !px-4 flex items-center justify-between border-b border-gray-100 h-14">
        <Typography.Text strong className="text-brand-primary">
          DMTS Staff
        </Typography.Text>
        <Badge count={2} size="small">
          <BellOutlined className="text-lg" />
        </Badge>
      </Header>
      <Content className="p-3 bg-gray-50 flex-1 overflow-auto pb-20">
        {children}
      </Content>
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 z-50">
        <Menu
          mode="horizontal"
          selectedKeys={[pathname]}
          items={navItems}
          onClick={({ key }) => router.push(key)}
          className="flex justify-around border-none"
        />
      </div>
    </Layout>
  );
}
