'use client';

import { useState } from 'react';
import { AppState } from '../AppShell';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/Card';
import { 
  Package, TrendingUp, AlertTriangle, DollarSign, 
  ArrowUpRight, ShoppingCart, Activity, Clock
} from 'lucide-react';
import { salesTrend, categoryData } from '@/lib/mockData';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, PieChart, Pie, Cell, Legend } from 'recharts';

const COLORS = ['#14b8a6', '#0ea5e9', '#8b5cf6', '#f59e0b', '#ec4899', '#10b981'];

export default function Dashboard({ state }: { state: AppState }) {
  const { stats, sales, medicines, setCurrentScreen, showToast } = state;
  const [period, setPeriod] = useState<'today' | 'week' | 'month'>('week');

  return (
    <div className="space-y-4 sm:space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3 sm:gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-semibold tracking-tight">Good morning,<br className="sm:hidden" /> Mian Abdullah 👋</h1>
          <p className="text-sm sm:text-base text-slate-500 mt-1">Here's what's happening today</p>
        </div>
        <div className="flex gap-2 text-xs sm:text-sm overflow-x-auto no-scrollbar">
          <button onClick={() => { setPeriod('today'); showToast('Showing today', 'info'); }} className={`px-3 sm:px-4 py-2 rounded-2xl whitespace-nowrap active:scale-95 ${period === 'today' ? 'bg-gradient-to-r from-teal-500 to-sky-500 text-white shadow-md' : 'bg-white border border-slate-200 text-slate-500'}`}>Today</button>
          <button onClick={() => { setPeriod('week'); showToast('Showing this week', 'info'); }} className={`px-3 sm:px-4 py-2 rounded-2xl whitespace-nowrap active:scale-95 ${period === 'week' ? 'bg-gradient-to-r from-teal-500 to-sky-500 text-white shadow-md' : 'bg-white border border-slate-200 text-slate-500'}`}>This week</button>
          <button onClick={() => { setPeriod('month'); showToast('Showing this month', 'info'); }} className={`px-3 sm:px-4 py-2 rounded-2xl whitespace-nowrap active:scale-95 ${period === 'month' ? 'bg-gradient-to-r from-teal-500 to-sky-500 text-white shadow-md' : 'bg-white border border-slate-200 text-slate-500'}`}>This month</button>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 lg:gap-6">
        <Card className="card-hover border-0 shadow-sm">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-slate-500">Total Medicines</CardTitle>
            <div className="w-9 h-9 bg-teal-50 rounded-xl flex items-center justify-center">
              <Package className="w-5 h-5 text-teal-600" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-2xl sm:text-3xl font-semibold tracking-tighter">{stats.totalMedicines}</div>
            <div className="text-emerald-600 text-xs flex items-center gap-1 mt-2">
              <ArrowUpRight className="w-3 h-3" /> +12 this month
            </div>
          </CardContent>
        </Card>

        <Card className="card-hover border-0 shadow-sm">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-slate-500">Today's Sales</CardTitle>
            <div className="w-9 h-9 bg-sky-50 rounded-xl flex items-center justify-center">
              <DollarSign className="w-5 h-5 text-sky-600" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-2xl sm:text-3xl font-semibold tracking-tighter">Rs. {stats.todaysSales.toLocaleString()}</div>
            <div className="text-emerald-600 text-xs flex items-center gap-1 mt-2">
              <ArrowUpRight className="w-3 h-3" /> 18% vs yesterday
            </div>
          </CardContent>
        </Card>

        <Card className="card-hover border-0 shadow-sm bg-gradient-to-br from-rose-500 to-orange-500 text-white">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium opacity-80">Low Stock Alert</CardTitle>
            <div className="w-9 h-9 bg-white/20 rounded-xl flex items-center justify-center">
              <AlertTriangle className="w-5 h-5" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-2xl sm:text-3xl font-semibold tracking-tighter">{stats.lowStockCount + stats.outOfStock}</div>
            <div className="text-white/80 text-xs mt-2">Reorder required</div>
          </CardContent>
        </Card>

        <Card className="card-hover border-0 shadow-sm">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-slate-500">Monthly Profit</CardTitle>
            <div className="w-9 h-9 bg-emerald-50 rounded-xl flex items-center justify-center">
              <TrendingUp className="w-5 h-5 text-emerald-600" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-2xl sm:text-3xl font-semibold tracking-tighter">Rs. {stats.totalProfit.toLocaleString()}</div>
            <div className="text-emerald-600 text-xs flex items-center gap-1 mt-2">
              <ArrowUpRight className="w-3 h-3" /> On track
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-6">
        {/* Sales Trend */}
        <Card className="lg:col-span-2 border-0 shadow-sm">
          <CardHeader className="flex-row items-center justify-between">
            <CardTitle className="flex items-center gap-2 text-sm sm:text-base">
              <Activity className="w-4 h-4 sm:w-5 sm:h-5 text-teal-600" />
              Sales Trend (Last 7 Days)
            </CardTitle>
            <div className="text-[10px] sm:text-xs px-2 sm:px-3 py-1 bg-slate-100 rounded-full text-slate-500 whitespace-nowrap">Rs. in thousands</div>
          </CardHeader>
          <CardContent className="h-[240px] sm:h-[280px]">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={salesTrend}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                <XAxis dataKey="day" tickLine={false} axisLine={false} style={{ fontSize: '12px' }} />
                <YAxis tickLine={false} axisLine={false} style={{ fontSize: '12px' }} />
                <Tooltip contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 30px rgba(0,0,0,0.1)' }} />
                <Line type="natural" dataKey="sales" stroke="#14b8a6" strokeWidth={3} dot={{ fill: '#14b8a6', r: 4 }} />
                <Line type="natural" dataKey="profit" stroke="#0ea5e9" strokeWidth={3} dot={{ fill: '#0ea5e9', r: 4 }} />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Category Distribution */}
        <Card className="border-0 shadow-sm">
          <CardHeader>
            <CardTitle className="text-sm sm:text-base">Sales by Category</CardTitle>
          </CardHeader>
          <CardContent className="h-[240px] sm:h-[280px]">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={categoryData} cx="50%" cy="50%" innerRadius={50} outerRadius={80} paddingAngle={2} dataKey="value">
                  {categoryData.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
                </Pie>
                <Legend wrapperStyle={{ fontSize: '11px' }} />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Recent Sales & Low Stock */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
        {/* Recent Sales */}
        <Card className="border-0 shadow-sm">
          <CardHeader className="flex-row items-center justify-between">
            <CardTitle className="flex items-center gap-2">
              <ShoppingCart className="w-5 h-5 text-teal-600" />
              Recent Transactions
            </CardTitle>
            <button 
              onClick={() => setCurrentScreen('billing')}
              className="text-xs text-teal-600 hover:underline flex items-center gap-1"
            >
              View all →
            </button>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {sales.slice(0, 5).map((sale) => (
                <div key={sale.id} className="flex items-center gap-3 p-3 bg-slate-50 rounded-2xl">
                  <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center text-teal-600 shadow-sm">
                    <ShoppingCart className="w-5 h-5" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="font-medium text-sm truncate">{sale.customerName}</div>
                    <div className="text-xs text-slate-500">{sale.items.length} items • {sale.time}</div>
                  </div>
                  <div className="text-right">
                    <div className="font-semibold text-sm">Rs. {sale.total}</div>
                    <div className={`text-xs px-2 py-0.5 rounded-full inline-block ${
                      sale.payment === 'CASH' ? 'bg-emerald-100 text-emerald-700' :
                      sale.payment === 'CARD' ? 'bg-sky-100 text-sky-700' :
                      'bg-violet-100 text-violet-700'
                    }`}>
                      {sale.payment}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Low Stock */}
        <Card className="border-0 shadow-sm">
          <CardHeader className="flex-row items-center justify-between">
            <CardTitle className="flex items-center gap-2">
              <AlertTriangle className="w-5 h-5 text-orange-500" />
              Critical Stock Alerts
            </CardTitle>
            <button 
              onClick={() => setCurrentScreen('inventory')}
              className="text-xs text-teal-600 hover:underline"
            >
              Manage →
            </button>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              {medicines.filter(m => m.quantity < 15).slice(0, 5).map((med) => (
                <div key={med.id} className="flex justify-between items-center p-3 bg-slate-50 rounded-2xl">
                  <div className="flex-1 min-w-0">
                    <div className="font-medium text-sm truncate">{med.name}</div>
                    <div className="text-xs text-slate-500">{med.company}</div>
                  </div>
                  <div className="text-right">
                    <div className={`text-sm font-semibold ${med.quantity === 0 ? 'text-rose-600' : 'text-orange-600'}`}>
                      {med.quantity === 0 ? 'Out of stock' : `${med.quantity} left`}
                    </div>
                    <div className="text-[10px] text-slate-400">{med.rackLocation}</div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
