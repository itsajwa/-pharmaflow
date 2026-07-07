'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { 
  LayoutDashboard, Package, ShoppingCart, Users, Truck, 
  FileText, Bell, Mic, Settings, LogOut, ScanBarcode 
} from 'lucide-react';

const navItems = [
  { href: '/', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/inventory', label: 'Inventory', icon: Package },
  { href: '/barcode', label: 'Barcode Scanner', icon: ScanBarcode },
  { href: '/billing', label: 'POS / Billing', icon: ShoppingCart },
  { href: '/customers', label: 'Customers', icon: Users },
  { href: '/suppliers', label: 'Suppliers', icon: Truck },
  { href: '/purchases', label: 'Purchases', icon: FileText },
  { href: '/reports', label: 'Reports', icon: FileText },
  { href: '/ai-assistant', label: 'AI Voice Assistant', icon: Mic },
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <div className="w-64 bg-white border-r border-slate-200 h-screen flex flex-col fixed">
      <div className="p-6 flex items-center gap-3 border-b border-slate-100">
        <div className="w-9 h-9 bg-teal-600 rounded-xl flex items-center justify-center text-white">
          <span className="text-xl font-bold">P</span>
        </div>
        <div>
          <div className="font-semibold text-xl tracking-tight text-slate-900">PharmaFlow</div>
          <div className="text-[10px] text-teal-600 font-medium -mt-1">PHARMACY OS</div>
        </div>
      </div>

      <div className="px-3 py-6 flex-1 overflow-y-auto">
        <nav className="space-y-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = pathname === item.href;
            
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center gap-3 px-4 py-3 rounded-2xl text-sm font-medium transition-all ${
                  isActive 
                    ? 'bg-teal-50 text-teal-700 shadow-sm' 
                    : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                }`}
              >
                <Icon className="w-5 h-5" />
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="mt-10 px-4">
          <div className="text-xs font-medium text-slate-400 px-4 mb-2">ALERTS</div>
          <div className="bg-amber-50 border border-amber-100 rounded-2xl p-4 text-xs">
            <div className="flex items-start gap-2">
              <Bell className="w-4 h-4 text-amber-500 mt-0.5" />
              <div>
                <div className="font-medium text-amber-700">8 medicines expiring soon</div>
                <div className="text-amber-600/80 mt-0.5">Review inventory alerts</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="border-t p-4 mt-auto">
        <div className="flex items-center gap-3 px-3 py-2">
          <div className="w-8 h-8 bg-slate-200 rounded-full flex items-center justify-center text-slate-600 text-sm font-semibold">
            AD
          </div>
          <div className="flex-1 min-w-0">
            <div className="text-sm font-medium truncate">Admin User</div>
            <div className="text-xs text-emerald-600">Online</div>
          </div>
          <button className="text-slate-400 hover:text-red-500 transition-colors">
            <LogOut className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );
}
