'use client';

import { Search, Bell, User } from 'lucide-react';
import { useState } from 'react';

export default function TopNav() {
  const [searchQuery, setSearchQuery] = useState('');

  return (
    <div className="h-16 bg-white border-b border-slate-200 px-8 flex items-center justify-between fixed right-0 left-64 z-50">
      <div className="flex-1 max-w-md relative">
        <div className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">
          <Search className="w-4 h-4" />
        </div>
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Search medicines, customers, suppliers..."
          className="w-full bg-slate-100 border-0 focus:ring-1 focus:ring-teal-200 pl-11 py-2.5 rounded-3xl text-sm placeholder:text-slate-400"
        />
      </div>

      <div className="flex items-center gap-6">
        <button className="relative text-slate-500 hover:text-slate-700 transition-colors">
          <Bell className="w-5 h-5" />
          <div className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 text-white text-[10px] font-medium rounded-full flex items-center justify-center">3</div>
        </button>

        <div className="flex items-center gap-3 pl-6 border-l">
          <div className="text-right">
            <div className="text-sm font-semibold">Mian Abdullah</div>
            <div className="text-xs text-teal-600 -mt-0.5">Pharmacist</div>
          </div>
          <div className="w-8 h-8 bg-violet-100 text-violet-700 rounded-2xl flex items-center justify-center font-semibold ring-2 ring-white">
            AR
          </div>
        </div>
      </div>
    </div>
  );
}
