'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Home, TrendingUp, BookOpen, BarChart3, Users, Settings } from 'lucide-react';

const navItems = [
  { name: 'Dashboard', href: '/', icon: Home },
  { name: 'Signals', href: '/signals', icon: TrendingUp },
  { name: 'Journal', href: '/journal', icon: BookOpen },
  { name: 'Statistics', href: '/statistics', icon: BarChart3 },
  { name: 'Accounts', href: '/accounts', icon: Users },
  { name: 'Settings', href: '/settings', icon: Settings },
];

export function Sidebar() {
  const pathname = usePathname();

  return (
    <div className="w-64 bg-[#111113] border-r border-[#D4AF37]/30 flex flex-col h-screen">
      <div className="p-6 border-b border-[#D4AF37]/30">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-[#D4AF37] rounded flex items-center justify-center text-black font-bold text-xl">S</div>
          <div>
            <div className="font-semibold text-xl tracking-tight">SCALPER</div>
            <div className="text-[10px] text-[#D4AF37]/70 -mt-1">S28 PROTOCOL</div>
          </div>
        </div>
      </div>

      <nav className="flex-1 p-4">
        <div className="space-y-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center gap-3 px-4 py-3 rounded-lg text-sm transition-all hover:bg-[#2A2A2E] ${isActive ? 'bg-[#2A2A2E] text-[#D4AF37] font-medium' : 'text-[#A1A1AA]'}`}
              >
                <Icon size={18} />
                {item.name}
              </Link>
            );
          })}
        </div>
      </nav>

      <div className="p-4 border-t border-[#D4AF37]/30 mt-auto">
        <div className="text-xs text-[#666] px-4">
          Powered by S28 Protocol™
        </div>
      </div>
    </div>
  );
}
