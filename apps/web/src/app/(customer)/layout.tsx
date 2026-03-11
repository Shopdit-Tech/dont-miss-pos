'use client';

import { ReactNode } from 'react';

export default function CustomerLayout({ children }: { children: ReactNode }) {
  return (
    <div className="customer-theme min-h-screen bg-paper-cream">
      <main className="max-w-md mx-auto relative">
        {children}
      </main>
    </div>
  );
}
