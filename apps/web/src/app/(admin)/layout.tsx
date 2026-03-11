'use client';

import { useState } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import { useAuth } from '@/lib/hooks/useAuth';
import {
  LayoutDashboard, UtensilsCrossed, ShoppingCart, Package,
  Users, BarChart3, Settings, ChevronLeft, ChevronRight,
  Bell, LogOut, Menu as MenuIcon,
} from 'lucide-react';

type NavItem = {
  label: string;
  href: string;
  icon: React.ReactNode;
  children?: { label: string; href: string }[];
};

const navItems: NavItem[] = [
  { label: 'Dashboard', href: '/admin/dashboard', icon: <LayoutDashboard size={20} /> },
  {
    label: 'Menu',
    href: '/admin/menu',
    icon: <UtensilsCrossed size={20} />,
    children: [
      { label: 'Categories', href: '/admin/menu/categories' },
      { label: 'Menu Items', href: '/admin/menu/items' },
    ],
  },
  { label: 'Orders', href: '/admin/orders', icon: <ShoppingCart size={20} /> },
  { label: 'Inventory', href: '/admin/inventory/stock', icon: <Package size={20} /> },
  { label: 'Staff', href: '/admin/operations/staff', icon: <Users size={20} /> },
  { label: 'Analytics', href: '/admin/analytics/sales', icon: <BarChart3 size={20} /> },
  { label: 'Settings', href: '/admin/settings/general', icon: <Settings size={20} /> },
];

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [expandedItem, setExpandedItem] = useState<string | null>(null);
  const router = useRouter();
  const pathname = usePathname();
  const { user, logout } = useAuth();

  const isActive = (href: string) => pathname.startsWith(href);

  const handleNav = (href: string) => {
    router.push(href);
    setMobileOpen(false);
  };

  const SidebarContent = () => (
    <>
      {/* Logo */}
      <div className="h-16 flex items-center px-4 border-b border-white/10">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-admin-sidebar-active rounded-lg flex items-center justify-center text-white text-sm">
            🍽️
          </div>
          {!collapsed && (
            <span className="text-white font-bold text-lg tracking-tight">
              DMTS POS
            </span>
          )}
        </div>
      </div>

      {/* Nav Items */}
      <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
        {navItems.map((item) => {
          const active = isActive(item.href);
          const hasChildren = item.children && item.children.length > 0;
          const isExpanded = expandedItem === item.label;

          return (
            <div key={item.label}>
              <button
                onClick={() => {
                  if (hasChildren) {
                    setExpandedItem(isExpanded ? null : item.label);
                  } else {
                    handleNav(item.href);
                  }
                }}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all ${
                  active
                    ? 'bg-admin-sidebar-active text-white'
                    : 'text-slate-400 hover:bg-admin-sidebar-hover hover:text-white'
                }`}
                title={collapsed ? item.label : undefined}
              >
                <span className="flex-shrink-0">{item.icon}</span>
                {!collapsed && (
                  <>
                    <span className="flex-1 text-left">{item.label}</span>
                    {hasChildren && (
                      <ChevronRight
                        size={16}
                        className={`transition-transform ${isExpanded ? 'rotate-90' : ''}`}
                      />
                    )}
                  </>
                )}
              </button>

              {/* Sub-items */}
              {hasChildren && isExpanded && !collapsed && (
                <div className="ml-8 mt-1 space-y-0.5">
                  {item.children?.map((child) => (
                    <button
                      key={child.href}
                      onClick={() => handleNav(child.href)}
                      className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-all ${
                        pathname === child.href
                          ? 'text-white bg-admin-sidebar-hover'
                          : 'text-slate-500 hover:text-white hover:bg-admin-sidebar-hover'
                      }`}
                    >
                      {child.label}
                    </button>
                  ))}
                </div>
              )}
            </div>
          );
        })}
      </nav>

      {/* User section */}
      {!collapsed && user && (
        <div className="p-4 border-t border-white/10">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 bg-admin-sidebar-active rounded-full flex items-center justify-center text-white text-sm font-bold">
              {user.displayName?.charAt(0) || '?'}
            </div>
            <div className="flex-1 min-w-0">
              <div className="text-white text-sm font-medium truncate">
                {user.displayName}
              </div>
              <div className="text-slate-500 text-xs truncate">
                {user.role}
              </div>
            </div>
            <button
              onClick={logout}
              className="text-slate-500 hover:text-white transition-colors"
              title="Sign out"
            >
              <LogOut size={18} />
            </button>
          </div>
        </div>
      )}
    </>
  );

  return (
    <div className="min-h-screen bg-admin-bg admin-theme font-main">
      {/* Desktop Sidebar */}
      <aside
        className={`hidden lg:flex flex-col fixed top-0 left-0 h-full bg-admin-sidebar z-30 transition-all duration-300 ${
          collapsed ? 'w-16' : 'w-60'
        }`}
      >
        <SidebarContent />
        {/* Collapse toggle */}
        <button
          onClick={() => setCollapsed(!collapsed)}
          className="absolute -right-3 top-20 w-6 h-6 bg-admin-sidebar border-2 border-admin-bg rounded-full flex items-center justify-center text-slate-400 hover:text-white transition-colors"
        >
          {collapsed ? <ChevronRight size={12} /> : <ChevronLeft size={12} />}
        </button>
      </aside>

      {/* Mobile sidebar overlay */}
      {mobileOpen && (
        <div className="lg:hidden fixed inset-0 z-40">
          <div className="absolute inset-0 bg-black/50" onClick={() => setMobileOpen(false)} />
          <aside className="relative w-64 h-full bg-admin-sidebar flex flex-col">
            <SidebarContent />
          </aside>
        </div>
      )}

      {/* Main content */}
      <div className={`transition-all duration-300 ${collapsed ? 'lg:ml-16' : 'lg:ml-60'}`}>
        {/* Top bar */}
        <header className="h-16 bg-white border-b border-admin-border flex items-center justify-between px-4 lg:px-6 sticky top-0 z-20">
          <div className="flex items-center gap-4">
            <button
              onClick={() => setMobileOpen(true)}
              className="lg:hidden p-2 text-admin-muted hover:text-admin-text"
            >
              <MenuIcon size={22} />
            </button>
          </div>

          <div className="flex items-center gap-3">
            <button className="relative p-2 text-admin-muted hover:text-admin-text rounded-lg hover:bg-gray-100 transition-colors">
              <Bell size={20} />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-admin-danger rounded-full" />
            </button>

            {user && (
              <div className="flex items-center gap-2 pl-3 border-l border-admin-border">
                <div className="w-8 h-8 bg-admin-primary rounded-full flex items-center justify-center text-white text-sm font-bold">
                  {user.displayName?.charAt(0) || '?'}
                </div>
                <span className="hidden md:block text-sm text-admin-text font-medium">
                  {user.displayName}
                </span>
              </div>
            )}
          </div>
        </header>

        {/* Page content */}
        <main className="p-4 lg:p-6">
          {children}
        </main>
      </div>
    </div>
  );
}
