'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Home, CalendarDays, BedDouble, Users } from 'lucide-react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export default function BottomNav() {
  const pathname = usePathname();

  const navItems = [
    { href: '/', icon: Home, label: 'หน้าแรก' },
    { href: '/bookings', icon: CalendarDays, label: 'การจอง' },
    { href: '/rooms', icon: BedDouble, label: 'ห้อง/แม่บ้าน' },
    { href: '/customers', icon: Users, label: 'ลูกค้า' },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 pb-safe shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.05)] z-50">
      <div className="flex justify-around items-center h-20 max-w-md mx-auto px-2">
        {navItems.map((item) => {
          const isActive = pathname === item.href || (item.href !== '/' && pathname.startsWith(item.href));
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex flex-col items-center justify-center w-full h-full space-y-1 touch-target transition-colors",
                isActive ? "text-primary" : "text-gray-500 hover:text-gray-900"
              )}
            >
              <item.icon className={cn("w-8 h-8", isActive ? "stroke-[2.5px]" : "stroke-[2px]")} />
              <span className={cn("text-sm font-medium", isActive && "font-bold")}>{item.label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
