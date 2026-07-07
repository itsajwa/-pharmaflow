'use client';

import { Medicine, Customer, Supplier, Sale, Purchase } from '@/lib/mockData';
import { 
  LayoutDashboard, Package, ShoppingCart, Users, Truck, 
  FileText, Bell, Mic, Settings, LogOut, ScanBarcode, Search,
  Menu, X, AlertTriangle, Clock, CheckCircle2, Plus, Home
} from 'lucide-react';
import { useState, useMemo } from 'react';

import Dashboard from './screens/Dashboard';
import Inventory from './screens/Inventory';
import BarcodeScanner from './screens/BarcodeScanner';
import Billing from './screens/Billing';
import Customers from './screens/Customers';
import Suppliers from './screens/Suppliers';
import Purchases from './screens/Purchases';
import Reports from './screens/Reports';
import AIAssistant from './screens/AIAssistant';
import SettingsScreen from './screens/Settings';

export type AppState = {
  currentScreen: string;
  setCurrentScreen: (s: string) => void;
  medicines: Medicine[];
  setMedicines: React.Dispatch<React.SetStateAction<Medicine[]>>;
  customers: Customer[];
  setCustomers: React.Dispatch<React.SetStateAction<Customer[]>>;
  suppliers: Supplier[];
  setSuppliers: React.Dispatch<React.SetStateAction<Supplier[]>>;
  sales: Sale[];
  setSales: React.Dispatch<React.SetStateAction<Sale[]>>;
  purchases: Purchase[];
  setPurchases: React.Dispatch<React.SetStateAction<Purchase[]>>;
  cart: {medicine: Medicine; qty: number}[];
  setCart: React.Dispatch<React.SetStateAction<{medicine: Medicine; qty: number}[]>>;
  stats: {
    totalMedicines: number;
    totalInventoryValue: number;
    todaysSales: number;
    monthlySales: number;
    lowStockCount: number;
    outOfStock: number;
    expiringSoon: number;
    expired: number;
    totalProfit: number;
  };
  showToast: (msg: string, type?: 'success'|'error'|'info') => void;
  onLogout: () => void;
};

const navItems = [
  { key: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { key: 'inventory', label: 'Inventory', icon: Package },
  { key: 'barcode', label: 'Scanner', icon: ScanBarcode },
  { key: 'billing', label: 'POS', icon: ShoppingCart },
  { key: 'customers', label: 'Customers', icon: Users },
  { key: 'suppliers', label: 'Suppliers', icon: Truck },
  { key: 'purchases', label: 'Purchases', icon: FileText },
  { key: 'reports', label: 'Reports', icon: FileText },
  { key: 'ai-assistant', label: 'AI Assistant', icon: Mic },
  { key: 'settings', label: 'Settings', icon: Settings },
];

// Bottom nav for mobile (main 5 screens)
const bottomNavItems = [
  { key: 'dashboard', label: 'Home', icon: Home },
  { key: 'inventory', label: 'Inventory', icon: Package },
  { key: 'billing', label: 'POS', icon: ShoppingCart },
  { key: 'barcode', label: 'Scan', icon: ScanBarcode },
  { key: 'ai-assistant', label: 'AI', icon: Mic },
];

export default function AppShell({ state }: { state: AppState }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [globalSearch, setGlobalSearch] = useState('');
  const [showNotif, setShowNotif] = useState(false);

  const renderScreen = () => {
    switch (state.currentScreen) {
      case 'dashboard': return <Dashboard state={state} />;
      case 'inventory': return <Inventory state={state} />;
      case 'barcode': return <BarcodeScanner state={state} />;
      case 'billing': return <Billing state={state} />;
      case 'customers': return <Customers state={state} />;
      case 'suppliers': return <Suppliers state={state} />;
      case 'purchases': return <Purchases state={state} />;
      case 'reports': return <Reports state={state} />;
      case 'ai-assistant': return <AIAssistant state={state} />;
      case 'settings': return <SettingsScreen state={state} />;
      default: return <Dashboard state={state} />;
    }
  };

  const searchResults = useMemo(() => {
    if (!globalSearch.trim()) return { medicines: [], customers: [], suppliers: [], sales: [] };
    const q = globalSearch.toLowerCase();
    return {
      medicines: state.medicines.filter(m => m.name.toLowerCase().includes(q) || m.barcode.includes(q)).slice(0, 3),
      customers: state.customers.filter(c => c.name.toLowerCase().includes(q) || c.phone.includes(q)).slice(0, 3),
      suppliers: state.suppliers.filter(s => s.name.toLowerCase().includes(q)).slice(0, 3),
      sales: state.sales.filter(s => s.customerName.toLowerCase().includes(q) || String(s.id).includes(q)).slice(0, 3),
    };
  }, [globalSearch, state.medicines, state.customers, state.suppliers, state.sales]);

  const hasResults = searchResults.medicines.length + searchResults.customers.length + searchResults.suppliers.length + searchResults.sales.length > 0;

  const notifications = useMemo(() => {
    const notifs: any[] = [];
    state.medicines.filter(m => m.quantity === 0).slice(0, 2).forEach(m => {
      notifs.push({ type: 'out', title: `${m.name} is out of stock`, desc: 'Reorder immediately', icon: AlertTriangle, color: 'rose', action: 'inventory' });
    });
    state.medicines.filter(m => m.quantity > 0 && m.quantity < 10).slice(0, 2).forEach(m => {
      notifs.push({ type: 'low', title: `${m.name} running low`, desc: `Only ${m.quantity} ${m.unit}s left`, icon: AlertTriangle, color: 'orange', action: 'inventory' });
    });
    const today = new Date();
    const in30 = new Date(today.getTime() + 30 * 86400000);
    state.medicines.filter(m => { const e = new Date(m.expiryDate); return e > today && e < in30; }).slice(0, 2).forEach(m => {
      notifs.push({ type: 'expiry', title: `${m.name} expiring soon`, desc: `Expires ${new Date(m.expiryDate).toLocaleDateString()}`, icon: Clock, color: 'amber', action: 'inventory' });
    });
    state.sales.slice(0, 2).forEach(s => {
      notifs.push({ type: 'sale', title: `New sale #${s.id}`, desc: `${s.customerName} • Rs. ${s.total}`, icon: CheckCircle2, color: 'emerald' });
    });
    return notifs.slice(0, 6);
  }, [state.medicines, state.sales]);

  const screenTitle = navItems.find(n => n.key === state.currentScreen)?.label || 'PharmaFlow';

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Mobile Top Header */}
      <header className="lg:hidden sticky top-0 z-30 bg-white border-b border-slate-200 px-4 h-14 flex items-center justify-between gap-3">
        <button 
          onClick={() => setMobileOpen(true)}
          className="w-10 h-10 flex items-center justify-center rounded-xl hover:bg-slate-100 active:bg-slate-200"
          aria-label="Open menu"
        >
          <Menu className="w-5 h-5" />
        </button>
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 bg-gradient-to-br from-teal-500 to-sky-600 rounded-lg flex items-center justify-center text-white text-xs font-bold">P</div>
          <span className="font-semibold">{screenTitle}</span>
        </div>
        <button 
          onClick={() => setShowNotif(!showNotif)}
          className="relative w-10 h-10 flex items-center justify-center rounded-xl hover:bg-slate-100 active:bg-slate-200"
          aria-label="Notifications"
        >
          <Bell className="w-5 h-5" />
          {notifications.length > 0 && (
            <div className="absolute top-1.5 right-1.5 w-4 h-4 bg-rose-500 text-white text-[9px] font-bold rounded-full flex items-center justify-center ring-2 ring-white">
              {notifications.length}
            </div>
          )}
        </button>
      </header>

      {/* Sidebar - Desktop fixed, Mobile drawer */}
      <aside className={`
        fixed inset-y-0 left-0 z-40 w-64 bg-white border-r border-slate-200 flex flex-col 
        transform transition-transform duration-300 ease-in-out
        lg:translate-x-0 lg:z-20
        ${mobileOpen ? 'translate-x-0' : '-translate-x-full'}
      `}>
        <div className="p-5 flex items-center justify-between border-b border-slate-100">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-teal-500 to-sky-600 rounded-2xl flex items-center justify-center text-white shadow-lg shadow-teal-500/30">
              <span className="text-lg font-bold">P</span>
            </div>
            <div>
              <div className="font-semibold text-lg tracking-tight text-slate-900">PharmaFlow</div>
              <div className="text-[10px] text-teal-600 font-semibold -mt-1 tracking-wider">PHARMACY OS</div>
            </div>
          </div>
          <button 
            onClick={() => setMobileOpen(false)}
            className="lg:hidden w-9 h-9 flex items-center justify-center rounded-xl hover:bg-slate-100"
            aria-label="Close menu"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <nav className="flex-1 px-3 py-4 overflow-y-auto space-y-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = state.currentScreen === item.key;
            return (
              <button
                key={item.key}
                onClick={() => { state.setCurrentScreen(item.key); setMobileOpen(false); }}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-2xl text-sm font-medium transition-all active:scale-95 ${
                  isActive 
                    ? 'bg-gradient-to-r from-teal-500 to-sky-500 text-white shadow-lg shadow-teal-500/30' 
                    : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900 active:bg-slate-200'
                }`}
              >
                <Icon className="w-5 h-5 flex-shrink-0" />
                <span className="text-left">{item.label}</span>
              </button>
            );
          })}
        </nav>

        <div className="p-4 border-t">
          <button 
            onClick={() => { state.setCurrentScreen('settings'); setMobileOpen(false); }}
            className="w-full flex items-center gap-3 px-3 py-2 hover:bg-slate-50 rounded-2xl transition active:bg-slate-100"
          >
            <div className="w-9 h-9 bg-gradient-to-br from-violet-500 to-fuchsia-500 rounded-2xl flex items-center justify-center text-white text-sm font-semibold ring-2 ring-white shadow">
              MA
            </div>
            <div className="flex-1 min-w-0 text-left">
              <div className="text-sm font-semibold truncate">Mian Abdullah</div>
              <div className="text-xs text-emerald-600 flex items-center gap-1">
                <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full"></span> Admin
              </div>
            </div>
          </button>
          <button 
            onClick={state.onLogout}
            className="w-full mt-2 flex items-center justify-center gap-2 px-3 py-2.5 text-sm text-rose-600 hover:bg-rose-50 rounded-xl transition active:bg-rose-100"
          >
            <LogOut className="w-4 h-4" /> Sign Out
          </button>
        </div>
      </aside>

      {/* Backdrop for mobile drawer */}
      {mobileOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-30 lg:hidden backdrop-blur-sm"
          onClick={() => setMobileOpen(false)}
        />
      )}

      {/* Main content area */}
      <div className="lg:pl-64 pb-20 lg:pb-0">
        {/* Desktop Top Nav */}
        <header className="hidden lg:flex sticky top-0 z-20 bg-white/80 backdrop-blur border-b border-slate-200 px-8 h-16 items-center justify-between gap-4">
          <div className="flex-1 max-w-xl relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              type="text"
              value={globalSearch}
              onChange={(e) => setGlobalSearch(e.target.value)}
              placeholder="Search medicines, customers, suppliers..."
              className="w-full bg-slate-100 border-0 focus:ring-2 focus:ring-teal-200 pl-11 py-2.5 rounded-2xl text-sm placeholder:text-slate-400 outline-none"
            />
            {globalSearch && hasResults && (
              <>
                <div className="fixed inset-0 z-40" onClick={() => setGlobalSearch('')} />
                <div className="absolute top-full left-0 right-0 mt-2 bg-white border border-slate-200 rounded-2xl shadow-2xl overflow-hidden z-50 max-h-[70vh] overflow-y-auto">
                  {searchResults.medicines.length > 0 && (
                    <div>
                      <div className="px-4 py-2 text-xs font-semibold text-slate-500 uppercase bg-slate-50">Medicines</div>
                      {searchResults.medicines.map(m => (
                        <button key={`m-${m.id}`} onClick={() => { state.setCurrentScreen('inventory'); setGlobalSearch(''); }} className="w-full flex items-center gap-3 p-3 hover:bg-slate-50 border-b border-slate-100 text-left">
                          <div className="w-9 h-9 bg-gradient-to-br from-teal-100 to-sky-100 rounded-xl flex items-center justify-center">
                            <Package className="w-4 h-4 text-teal-600" />
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="font-medium text-sm truncate">{m.name}</div>
                            <div className="text-xs text-slate-500">{m.company} • {m.quantity} in stock</div>
                          </div>
                          <div className="text-sm font-semibold">Rs. {m.sellingPrice}</div>
                        </button>
                      ))}
                    </div>
                  )}
                  {searchResults.customers.length > 0 && (
                    <div>
                      <div className="px-4 py-2 text-xs font-semibold text-slate-500 uppercase bg-slate-50">Customers</div>
                      {searchResults.customers.map(c => (
                        <button key={`c-${c.id}`} onClick={() => { state.setCurrentScreen('customers'); setGlobalSearch(''); }} className="w-full flex items-center gap-3 p-3 hover:bg-slate-50 border-b border-slate-100 text-left">
                          <div className="w-9 h-9 bg-gradient-to-br from-violet-100 to-fuchsia-100 rounded-xl flex items-center justify-center">
                            <Users className="w-4 h-4 text-violet-600" />
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="font-medium text-sm truncate">{c.name}</div>
                            <div className="text-xs text-slate-500">{c.phone}</div>
                          </div>
                        </button>
                      ))}
                    </div>
                  )}
                  {searchResults.suppliers.length > 0 && (
                    <div>
                      <div className="px-4 py-2 text-xs font-semibold text-slate-500 uppercase bg-slate-50">Suppliers</div>
                      {searchResults.suppliers.map(s => (
                        <button key={`s-${s.id}`} onClick={() => { state.setCurrentScreen('suppliers'); setGlobalSearch(''); }} className="w-full flex items-center gap-3 p-3 hover:bg-slate-50 border-b border-slate-100 text-left">
                          <div className="w-9 h-9 bg-gradient-to-br from-orange-100 to-rose-100 rounded-xl flex items-center justify-center">
                            <Truck className="w-4 h-4 text-orange-600" />
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="font-medium text-sm truncate">{s.name}</div>
                            <div className="text-xs text-slate-500">{s.phone}</div>
                          </div>
                        </button>
                      ))}
                    </div>
                  )}
                  {searchResults.sales.length > 0 && (
                    <div>
                      <div className="px-4 py-2 text-xs font-semibold text-slate-500 uppercase bg-slate-50">Sales</div>
                      {searchResults.sales.map(s => (
                        <button key={`sa-${s.id}`} onClick={() => { state.setCurrentScreen('reports'); setGlobalSearch(''); }} className="w-full flex items-center gap-3 p-3 hover:bg-slate-50 border-b border-slate-100 text-left">
                          <div className="w-9 h-9 bg-gradient-to-br from-emerald-100 to-teal-100 rounded-xl flex items-center justify-center">
                            <ShoppingCart className="w-4 h-4 text-emerald-600" />
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="font-medium text-sm truncate">Sale #{s.id}</div>
                            <div className="text-xs text-slate-500">{s.customerName} • {s.date}</div>
                          </div>
                          <div className="text-sm font-semibold">Rs. {s.total}</div>
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              </>
            )}
          </div>

          <div className="flex items-center gap-2">
            <div className="relative">
              <button 
                onClick={() => setShowNotif(!showNotif)}
                className="relative p-2 text-slate-500 hover:text-slate-700 hover:bg-slate-100 rounded-xl transition-colors"
              >
                <Bell className="w-5 h-5" />
                {notifications.length > 0 && (
                  <div className="absolute top-1 right-1 w-4 h-4 bg-rose-500 text-white text-[9px] font-bold rounded-full flex items-center justify-center ring-2 ring-white">
                    {notifications.length}
                  </div>
                )}
              </button>
              {showNotif && (
                <>
                  <div className="fixed inset-0 z-40" onClick={() => setShowNotif(false)} />
                  <div className="absolute top-full right-0 mt-2 w-96 bg-white border border-slate-200 rounded-2xl shadow-2xl overflow-hidden z-50">
                    <div className="p-4 border-b flex items-center justify-between">
                      <h3 className="font-semibold">Notifications</h3>
                      <button onClick={() => { state.setCurrentScreen('inventory'); setShowNotif(false); }} className="text-xs text-teal-600 hover:underline">View all</button>
                    </div>
                    <div className="max-h-96 overflow-y-auto">
                      {notifications.map((n, i) => {
                        const Icon = n.icon;
                        const colorMap: any = { rose: 'bg-rose-100 text-rose-600', orange: 'bg-orange-100 text-orange-600', amber: 'bg-amber-100 text-amber-600', emerald: 'bg-emerald-100 text-emerald-600' };
                        return (
                          <button key={i} onClick={() => { if (n.action) state.setCurrentScreen(n.action); setShowNotif(false); }} className="w-full flex items-start gap-3 p-4 hover:bg-slate-50 border-b last:border-0 text-left">
                            <div className={`w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0 ${colorMap[n.color]}`}>
                              <Icon className="w-4 h-4" />
                            </div>
                            <div className="flex-1 min-w-0">
                              <div className="font-medium text-sm">{n.title}</div>
                              <div className="text-xs text-slate-500 mt-0.5">{n.desc}</div>
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </>
              )}
            </div>

            <button 
              onClick={() => state.setCurrentScreen('billing')}
              className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-teal-500 to-sky-500 text-white rounded-xl text-sm font-medium shadow-lg shadow-teal-500/30 hover:shadow-xl transition-shadow active:scale-95"
            >
              <Plus className="w-4 h-4" />
              New Sale
            </button>
          </div>
        </header>

        {/* Mobile search bar */}
        <div className="lg:hidden px-4 py-3 bg-white border-b border-slate-200">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              type="text"
              value={globalSearch}
              onChange={(e) => setGlobalSearch(e.target.value)}
              placeholder="Search..."
              className="w-full bg-slate-100 border-0 focus:ring-2 focus:ring-teal-200 pl-11 py-2.5 rounded-2xl text-sm placeholder:text-slate-400 outline-none"
            />
            {globalSearch && hasResults && (
              <>
                <div className="fixed inset-0 z-40" onClick={() => setGlobalSearch('')} />
                <div className="absolute top-full left-0 right-0 mt-2 bg-white border border-slate-200 rounded-2xl shadow-2xl overflow-hidden z-50 max-h-[60vh] overflow-y-auto">
                  {searchResults.medicines.length > 0 && (
                    <>
                      <div className="px-4 py-2 text-xs font-semibold text-slate-500 uppercase bg-slate-50">Medicines</div>
                      {searchResults.medicines.map(m => (
                        <button key={`m-${m.id}`} onClick={() => { state.setCurrentScreen('inventory'); setGlobalSearch(''); }} className="w-full flex items-center gap-3 p-3 hover:bg-slate-50 border-b text-left active:bg-slate-100">
                          <div className="w-9 h-9 bg-gradient-to-br from-teal-100 to-sky-100 rounded-xl flex items-center justify-center">
                            <Package className="w-4 h-4 text-teal-600" />
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="font-medium text-sm truncate">{m.name}</div>
                            <div className="text-xs text-slate-500">{m.quantity} in stock</div>
                          </div>
                          <div className="text-sm font-semibold">Rs. {m.sellingPrice}</div>
                        </button>
                      ))}
                    </>
                  )}
                </div>
              </>
            )}
          </div>
        </div>

        {/* Mobile notifications dropdown */}
        {showNotif && (
          <>
            <div className="fixed inset-0 z-40 bg-black/20" onClick={() => setShowNotif(false)} />
            <div className="lg:hidden fixed top-14 right-2 left-2 z-50 bg-white border border-slate-200 rounded-2xl shadow-2xl overflow-hidden max-h-[70vh] overflow-y-auto">
              <div className="p-4 border-b flex items-center justify-between">
                <h3 className="font-semibold">Notifications</h3>
                <button onClick={() => setShowNotif(false)} className="w-8 h-8 flex items-center justify-center rounded-xl hover:bg-slate-100">
                  <X className="w-4 h-4" />
                </button>
              </div>
              {notifications.length > 0 ? notifications.map((n, i) => {
                const Icon = n.icon;
                const colorMap: any = { rose: 'bg-rose-100 text-rose-600', orange: 'bg-orange-100 text-orange-600', amber: 'bg-amber-100 text-amber-600', emerald: 'bg-emerald-100 text-emerald-600' };
                return (
                  <button key={i} onClick={() => { if (n.action) state.setCurrentScreen(n.action); setShowNotif(false); }} className="w-full flex items-start gap-3 p-4 hover:bg-slate-50 border-b last:border-0 text-left active:bg-slate-100">
                    <div className={`w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0 ${colorMap[n.color]}`}>
                      <Icon className="w-4 h-4" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="font-medium text-sm">{n.title}</div>
                      <div className="text-xs text-slate-500 mt-0.5">{n.desc}</div>
                    </div>
                  </button>
                );
              }) : (
                <div className="p-8 text-center text-slate-400 text-sm">
                  <Bell className="w-8 h-8 mx-auto mb-2 opacity-30" />
                  No new notifications
                </div>
              )}
            </div>
          </>
        )}

        <main className="p-3 sm:p-4 lg:p-8 max-w-[1400px] mx-auto">
          {renderScreen()}
        </main>
      </div>

      {/* Mobile Bottom Navigation */}
      <nav className="lg:hidden fixed bottom-0 left-0 right-0 z-30 bg-white border-t border-slate-200 shadow-[0_-4px_20px_rgba(0,0,0,0.05)] safe-area-inset-bottom">
        <div className="grid grid-cols-5">
          {bottomNavItems.map((item) => {
            const Icon = item.icon;
            const isActive = state.currentScreen === item.key;
            return (
              <button
                key={item.key}
                onClick={() => { state.setCurrentScreen(item.key); setMobileOpen(false); }}
                className={`flex flex-col items-center justify-center py-2 px-1 gap-1 transition-colors active:bg-slate-100 ${
                  isActive ? 'text-teal-600' : 'text-slate-500'
                }`}
              >
                <div className={`w-8 h-8 flex items-center justify-center rounded-xl ${isActive ? 'bg-teal-50' : ''}`}>
                  <Icon className="w-5 h-5" />
                </div>
                <span className="text-[10px] font-medium">{item.label}</span>
              </button>
            );
          })}
        </div>
      </nav>
    </div>
  );
}
