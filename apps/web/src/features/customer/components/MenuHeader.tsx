'use client';

import { Search } from 'lucide-react';
import { WeatherDoodle, CoffeeDoodle } from '@/components/shared/DoodleIcons';

type MenuHeaderProps = {
  merchantName: string;
  tableId: string;
  searchQuery: string;
  onSearchChange: (query: string) => void;
};

export const MenuHeader = ({ merchantName, tableId, searchQuery, onSearchChange }: MenuHeaderProps) => {
  const today = new Date();
  const dayName = today.toLocaleDateString('en-US', { weekday: 'long' });
  const monthDay = today.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });

  return (
    <div className="bg-paper-warm border-b-2 border-paper-line px-4 pt-6 pb-4 relative">
      {/* Date and weather widget - top right */}
      <div className="absolute top-3 right-4 text-xs text-paper-brown/70 font-handwritten flex flex-col items-end gap-0.5">
        <div className="flex items-center gap-1.5">
          <span>{monthDay}</span>
          <WeatherDoodle />
        </div>
        <div className="flex items-center gap-1">
          <CoffeeDoodle />
          <span className="text-[10px]">table {tableId}</span>
        </div>
      </div>

      {/* Main title */}
      <div className="pr-20">
        <div className="flex items-center gap-2 mb-1">
          <span className="text-xl">🗓️</span>
          <span className="font-handwritten text-sm text-paper-brown/60">
            {dayName}
          </span>
        </div>
        <h1 className="font-handwritten text-3xl text-paper-ink leading-tight">
          {merchantName || "don&apos;t miss this saturday"}
        </h1>
        <p className="font-handwritten text-paper-brown text-lg mt-1">
          ✨ today&apos;s menu ✨
        </p>
      </div>

      {/* Search bar */}
      <div className="mt-4 relative">
        <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-paper-brown opacity-50" />
        <input
          type="text"
          placeholder="search menu..."
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          className="w-full bg-paper-cream border border-paper-line rounded-full py-2.5 pl-10 pr-4 font-handwritten text-base text-paper-ink placeholder:text-paper-brown/40 focus:outline-none focus:ring-2 focus:ring-paper-accent/30 focus:border-paper-accent/50 transition-all"
        />
      </div>
    </div>
  );
};
