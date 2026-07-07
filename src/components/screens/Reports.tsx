'use client';

import { useState } from 'react';
import { AppState } from '../AppShell';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/Card';
import { salesTrend, categoryData } from '@/lib/mockData';
import { FileText, Download, TrendingUp, Package, AlertTriangle, DollarSign, Calendar, Award } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, PieChart, Pie, Cell, Legend } from 'recharts';

const COLORS = ['#14b8a6', '#0ea5e9', '#8b5cf6', '#f59e0b', '#ec4899', '#10b981'];

export default function Reports({ state }: { state: AppState }) {
  const { stats, sales, medicines, showToast } = state;
  const [period, setPeriod] = useState<'daily'|'weekly'|'monthly'>('weekly');
  const [activeReport, setActiveReport] = useState<'sales'|'profit'|'inventory'|'lowStock'|'expiry'|'topSelling'>('sales');

  const topSelling = medicines.slice(0, 5).map(m => ({ name: m.name, sales: Math.floor(Math.random() * 200) + 50 }));

  const reportCards = [
    { key: 'sales', label: 'Sales Report', icon: TrendingUp, value: `Rs. ${stats.monthlySales.toLocaleString()}`, color: 'teal' },
    { key: 'profit', label: 'Profit Report', icon: DollarSign, value: `Rs. ${stats.totalProfit.toLocaleString()}`, color: 'emerald' },
    { key: 'inventory', label: 'Inventory Value', icon: Package, value: `Rs. ${stats.totalInventoryValue.toLocaleString()}`, color: 'sky' },
    { key: 'lowStock', label: 'Low Stock', icon: AlertTriangle, value: stats.lowStockCount, color: 'orange' },
    { key: 'expiry', label: 'Expiring Soon', icon: Calendar, value: stats.expiringSoon, color: 'amber' },
    { key: 'topSelling', label: 'Top Sellers', icon: Award, value: '5 items', color: 'violet' },
  ];

  return (
    <div className="space-y-4 sm:space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight">Reports & Analytics</h1>
          <p className="text-sm sm:text-base text-slate-500 mt-1">Deep insights into your pharmacy performance</p>
        </div>
        <div className="flex gap-2">
          <div className="bg-white border border-slate-200 rounded-2xl p-1 flex">
            {(['daily', 'weekly', 'monthly'] as const).map(p => (
              <button key={p} onClick={() => setPeriod(p)} className={`px-4 py-2 rounded-xl text-sm font-medium capitalize ${period === p ? 'bg-teal-600 text-white' : 'text-slate-500'}`}>
                {p}
              </button>
            ))}
          </div>
          <button 
            onClick={() => {
              const header = 'ID,Customer,Items,Total,Payment,Date,Time\n';
              const rows = sales.map(s => `${s.id},"${s.customerName}",${s.items.length},${s.total},${s.payment},${s.date},${s.time}`).join('\n');
              const csv = header + rows;
              const blob = new Blob([csv], { type: 'text/csv' });
              const url = URL.createObjectURL(blob);
              const a = document.createElement('a');
              a.href = url;
              a.download = `${period}-report-${new Date().toISOString().slice(0,10)}.csv`;
              a.click();
              URL.revokeObjectURL(url);
              showToast(`${period} report exported (${sales.length} records)`, 'success');
            }}
            className="px-4 py-2 bg-white border border-slate-200 rounded-2xl text-sm font-medium flex items-center gap-2 hover:bg-slate-50"
          >
            <Download className="w-4 h-4" /> Export
          </button>
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
        {reportCards.map(card => {
          const Icon = card.icon;
          return (
            <button 
              key={card.key}
              onClick={() => setActiveReport(card.key as any)}
              className={`p-4 bg-white rounded-2xl border text-left transition ${activeReport === card.key ? 'border-teal-500 shadow-lg' : 'border-slate-200 hover:shadow-md'}`}
            >
              <Icon className={`w-5 h-5 mb-2 ${activeReport === card.key ? 'text-teal-600' : 'text-slate-400'}`} />
              <div className="text-xs text-slate-500">{card.label}</div>
              <div className="font-semibold text-lg mt-1">{card.value}</div>
            </button>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="border-0 shadow-sm">
          <CardHeader>
            <CardTitle>
              {activeReport === 'sales' && 'Sales Over Time'}
              {activeReport === 'profit' && 'Profit Margin'}
              {activeReport === 'inventory' && 'Inventory Value Trend'}
              {activeReport === 'lowStock' && 'Low Stock Items'}
              {activeReport === 'expiry' && 'Expiring Medicines'}
              {activeReport === 'topSelling' && 'Top Selling Medicines'}
            </CardTitle>
          </CardHeader>
          <CardContent className="h-[300px]">
            {(activeReport === 'sales' || activeReport === 'profit' || activeReport === 'inventory') && (
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={salesTrend}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                  <XAxis dataKey="day" tickLine={false} axisLine={false} style={{ fontSize: '12px' }} />
                  <YAxis tickLine={false} axisLine={false} style={{ fontSize: '12px' }} />
                  <Tooltip contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 30px rgba(0,0,0,0.1)' }} />
                  <Bar dataKey={activeReport === 'sales' ? 'sales' : activeReport === 'profit' ? 'profit' : 'sales'} fill="#14b8a6" radius={[8, 8, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            )}
            {(activeReport === 'lowStock' || activeReport === 'expiry') && (
              <div className="h-full overflow-y-auto space-y-2">
                {medicines.filter(m => activeReport === 'lowStock' ? m.quantity < 15 : true).slice(0, 8).map(m => (
                  <div key={m.id} className="flex justify-between items-center p-3 bg-slate-50 rounded-xl">
                    <div>
                      <div className="font-medium text-sm">{m.name}</div>
                      <div className="text-xs text-slate-500">{m.company}</div>
                    </div>
                    <div className="text-right">
                      <div className={`font-semibold text-sm ${activeReport === 'lowStock' ? (m.quantity === 0 ? 'text-rose-600' : 'text-orange-600') : 'text-amber-600'}`}>
                        {activeReport === 'lowStock' ? `${m.quantity} left` : new Date(m.expiryDate).toLocaleDateString('en-IN', { month: 'short', year: '2-digit' })}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
            {activeReport === 'topSelling' && (
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={topSelling} layout="vertical">
                  <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                  <XAxis type="number" style={{ fontSize: '12px' }} />
                  <YAxis type="category" dataKey="name" style={{ fontSize: '11px' }} width={120} />
                  <Tooltip contentStyle={{ borderRadius: '12px', border: 'none' }} />
                  <Bar dataKey="sales" fill="#8b5cf6" radius={[0, 8, 8, 0]} />
                </BarChart>
              </ResponsiveContainer>
            )}
          </CardContent>
        </Card>

        <Card className="border-0 shadow-sm">
          <CardHeader>
            <CardTitle>Category Breakdown</CardTitle>
          </CardHeader>
          <CardContent className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={categoryData} cx="50%" cy="50%" outerRadius={100} paddingAngle={2} dataKey="value" label>
                  {categoryData.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
                </Pie>
                <Tooltip />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Recent transactions table */}
      <Card className="border-0 shadow-sm">
        <CardHeader className="flex-row items-center justify-between">
          <CardTitle>All Transactions</CardTitle>
          <div className="flex gap-2">
            <button 
              onClick={() => {
                const header = 'Invoice,Customer,Items,Amount,Payment,Date\n';
                const rows = sales.map(s => `#${s.id},"${s.customerName}",${s.items.length},Rs. ${s.total},${s.payment},"${s.date} ${s.time}"`).join('\n');
                const csv = header + rows;
                const blob = new Blob([csv], { type: 'text/csv' });
                const url = URL.createObjectURL(blob);
                const a = document.createElement('a');
                a.href = url;
                a.download = `transactions-${new Date().toISOString().slice(0,10)}.csv`;
                a.click();
                URL.revokeObjectURL(url);
                showToast('Transactions exported as CSV', 'success');
              }}
              className="px-3 py-1.5 text-xs bg-slate-100 rounded-xl hover:bg-slate-200"
            >
              CSV
            </button>
            <button 
              onClick={() => {
                const w = window.open('', '_blank');
                if (w) {
                  const rows = sales.map(s => `<tr><td>#${s.id}</td><td>${s.customerName}</td><td>${s.items.length}</td><td>Rs. ${s.total}</td><td>${s.payment}</td><td>${s.date} ${s.time}</td></tr>`).join('');
                  w.document.write(`<!DOCTYPE html><html><head><title>Transactions Report</title><style>body{font-family:system-ui;padding:40px}h1{color:#14b8a6}table{width:100%;border-collapse:collapse;margin-top:20px}th,td{padding:10px;text-align:left;border-bottom:1px solid #e2e8f0}th{background:#f1f5f9;font-weight:600}</style></head><body><h1>PharmaFlow Transactions Report</h1><p>Generated: ${new Date().toLocaleString()}</p><p>Total Sales: ${sales.length} | Total Revenue: Rs. ${sales.reduce((s,x)=>s+x.total,0)}</p><table><thead><tr><th>Invoice</th><th>Customer</th><th>Items</th><th>Amount</th><th>Payment</th><th>Date</th></tr></thead><tbody>${rows}</tbody></table></body></html>`);
                  w.document.close();
                  setTimeout(() => w.print(), 500);
                }
                showToast('PDF report opened for printing', 'success');
              }}
              className="px-3 py-1.5 text-xs bg-slate-100 rounded-xl hover:bg-slate-200"
            >
              PDF
            </button>
          </div>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b text-left text-xs text-slate-500 uppercase">
                  <th className="pb-3 font-medium">Invoice</th>
                  <th className="pb-3 font-medium">Customer</th>
                  <th className="pb-3 font-medium">Items</th>
                  <th className="pb-3 font-medium text-right">Amount</th>
                  <th className="pb-3 font-medium text-right">Payment</th>
                  <th className="pb-3 font-medium text-right">Date</th>
                </tr>
              </thead>
              <tbody className="divide-y">
                {sales.map(s => (
                  <tr key={s.id} className="table-row">
                    <td className="py-3 font-mono text-xs">#{s.id}</td>
                    <td className="py-3">{s.customerName}</td>
                    <td className="py-3 text-slate-500">{s.items.length} items</td>
                    <td className="py-3 text-right font-medium">Rs. {s.total}</td>
                    <td className="py-3 text-right">
                      <span className={`text-xs px-2 py-0.5 rounded-full ${
                        s.payment === 'CASH' ? 'bg-emerald-100 text-emerald-700' :
                        s.payment === 'CARD' ? 'bg-sky-100 text-sky-700' :
                        'bg-violet-100 text-violet-700'
                      }`}>{s.payment}</span>
                    </td>
                    <td className="py-3 text-right text-slate-500">{s.date} {s.time}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
