'use client';

import { useState, useMemo } from 'react';
import { 
  Medicine, Customer, Supplier, Sale, Purchase,
  initialMedicines, initialCustomers, initialSuppliers, initialSales, initialPurchases
} from '@/lib/mockData';

// ====== Login Screen ======
function LoginScreen({ onLogin }: { onLogin: () => void }) {
  const [email, setEmail] = useState('admin@pharmaflow.com');
  const [password, setPassword] = useState('demo1234');
  const [mode, setMode] = useState<'login' | 'forgot'>('login');
  const [forgotSent, setForgotSent] = useState(false);

  return (
    <div className="min-h-screen grid grid-cols-1 lg:grid-cols-2">
      {/* Left branding panel */}
      <div className="hidden lg:flex relative overflow-hidden bg-gradient-to-br from-teal-600 via-teal-700 to-sky-800 text-white p-12 flex-col justify-between">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 bg-white/15 backdrop-blur rounded-2xl flex items-center justify-center font-bold text-xl">P</div>
          <div>
            <div className="font-semibold text-xl">PharmaFlow</div>
            <div className="text-xs opacity-70">PHARMACY MANAGEMENT OS</div>
          </div>
        </div>

        <div className="space-y-6">
          <h1 className="text-5xl font-semibold leading-tight tracking-tight">
            Run your pharmacy<br />with confidence.
          </h1>
          <p className="text-white/80 text-lg max-w-md">
            Inventory, billing, reports, barcode scanning and an AI voice assistant — all in one premium workspace.
          </p>
          <div className="grid grid-cols-3 gap-4 pt-4">
            <Stat label="Medicines" value="10K+" />
            <Stat label="Pharmacies" value="350+" />
            <Stat label="Uptime" value="99.9%" />
          </div>
        </div>

        <div className="text-xs opacity-60">© 2026 PharmaFlow. All rights reserved.</div>
        <div className="absolute -right-24 -bottom-24 w-96 h-96 bg-white/5 rounded-full"></div>
        <div className="absolute right-12 top-24 w-48 h-48 bg-white/5 rounded-full"></div>
      </div>

      {/* Right form panel */}
      <div className="flex items-center justify-center p-8 bg-slate-50">
        <div className="w-full max-w-md">
          <div className="lg:hidden flex items-center gap-3 mb-8">
            <div className="w-10 h-10 bg-teal-600 rounded-xl flex items-center justify-center text-white font-bold">P</div>
            <div className="font-semibold text-xl">PharmaFlow</div>
          </div>

          {mode === 'login' ? (
            <>
              <h2 className="text-3xl font-semibold tracking-tight">Welcome back</h2>
              <p className="text-slate-500 mt-1">Sign in to access your pharmacy dashboard.</p>

              <form onSubmit={(e) => { e.preventDefault(); onLogin(); }} className="mt-8 space-y-5">
                <div>
                  <label className="text-xs font-medium text-slate-600 uppercase tracking-wide">Email</label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="mt-2 w-full px-4 py-3 bg-white border border-slate-200 rounded-2xl focus:ring-2 focus:ring-teal-200 focus:border-teal-400 outline-none"
                    placeholder="you@pharmacy.com"
                  />
                </div>
                <div>
                  <div className="flex justify-between items-center">
                    <label className="text-xs font-medium text-slate-600 uppercase tracking-wide">Password</label>
                    <button type="button" onClick={() => setMode('forgot')} className="text-xs text-teal-600 hover:underline">Forgot?</button>
                  </div>
                  <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="mt-2 w-full px-4 py-3 bg-white border border-slate-200 rounded-2xl focus:ring-2 focus:ring-teal-200 focus:border-teal-400 outline-none"
                    placeholder="••••••••"
                  />
                </div>
                <label className="flex items-center gap-2 text-sm text-slate-600">
                  <input type="checkbox" className="rounded accent-teal-600" defaultChecked />
                  Remember me on this device
                </label>
                <button type="submit" className="w-full bg-teal-600 hover:bg-teal-700 text-white py-3 rounded-2xl font-medium transition-colors shadow-lg shadow-teal-600/20">
                  Sign In
                </button>

                <div className="flex items-center gap-3 text-xs text-slate-400 pt-2">
                  <div className="flex-1 h-px bg-slate-200"></div>
                  or continue with
                  <div className="flex-1 h-px bg-slate-200"></div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <button type="button" onClick={onLogin} className="py-2.5 border border-slate-200 bg-white rounded-2xl text-sm font-medium hover:bg-slate-50 transition-colors">Google</button>
                  <button type="button" onClick={onLogin} className="py-2.5 border border-slate-200 bg-white rounded-2xl text-sm font-medium hover:bg-slate-50 transition-colors">Apple</button>
                </div>

                <div className="bg-amber-50 border border-amber-100 text-amber-700 text-xs rounded-2xl p-3">
                  <strong>Demo credentials:</strong> admin@pharmaflow.com / demo1234
                </div>
              </form>
            </>
          ) : (
            <>
              <button onClick={() => { setMode('login'); setForgotSent(false); }} className="text-sm text-slate-500 hover:text-slate-700 mb-6 inline-flex items-center gap-1">
                ← Back to login
              </button>
              <h2 className="text-3xl font-semibold tracking-tight">Reset password</h2>
              <p className="text-slate-500 mt-1">We'll send a secure link to your registered email.</p>

              <form onSubmit={(e) => { e.preventDefault(); setForgotSent(true); }} className="mt-8 space-y-5">
                <div>
                  <label className="text-xs font-medium text-slate-600 uppercase tracking-wide">Email address</label>
                  <input
                    type="email"
                    defaultValue={email}
                    className="mt-2 w-full px-4 py-3 bg-white border border-slate-200 rounded-2xl focus:ring-2 focus:ring-teal-200 focus:border-teal-400 outline-none"
                    placeholder="you@pharmacy.com"
                  />
                </div>
                <button type="submit" className="w-full bg-teal-600 hover:bg-teal-700 text-white py-3 rounded-2xl font-medium transition-colors shadow-lg shadow-teal-600/20">
                  Send Reset Link
                </button>
                {forgotSent && (
                  <div className="bg-emerald-50 border border-emerald-200 text-emerald-700 text-sm rounded-2xl p-4">
                    ✓ Reset link sent. Check your inbox.
                  </div>
                )}
              </form>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="bg-white/10 backdrop-blur rounded-2xl p-4">
      <div className="text-2xl font-semibold">{value}</div>
      <div className="text-xs opacity-70 mt-1">{label}</div>
    </div>
  );
}

// ====== Main App (imported by page.tsx) ======
export default function PharmacyPrototype() {
  const [authed, setAuthed] = useState(false);

  if (!authed) {
    return <LoginScreen onLogin={() => setAuthed(true)} />;
  }

  return <AppMain onLogout={() => setAuthed(false)} />;
}

// ====== App Main Shell ======
import AppShell from '@/components/AppShell';

function AppMain({ onLogout }: { onLogout: () => void }) {
  const [currentScreen, setCurrentScreen] = useState<string>('dashboard');
  const [medicines, setMedicines] = useState<Medicine[]>(initialMedicines);
  const [customers, setCustomers] = useState<Customer[]>(initialCustomers);
  const [suppliers, setSuppliers] = useState<Supplier[]>(initialSuppliers);
  const [sales, setSales] = useState<Sale[]>(initialSales);
  const [purchases, setPurchases] = useState<Purchase[]>(initialPurchases);
  const [cart, setCart] = useState<{medicine: Medicine; qty: number}[]>([]);
  const [toast, setToast] = useState<{msg: string; type: 'success'|'error'|'info'} | null>(null);

  const showToast = (msg: string, type: 'success'|'error'|'info' = 'success') => {
    setToast({ msg, type });
    setTimeout(() => setToast(null), 2800);
  };

  const stats = useMemo(() => {
    const totalMedicines = medicines.length;
    const totalInventoryValue = medicines.reduce((s, m) => s + m.quantity * m.purchasePrice, 0);
    const todaysSales = sales.filter(s => s.date === 'Today').reduce((s, x) => s + x.total, 0);
    const monthlySales = sales.reduce((s, x) => s + x.total, 0);
    const lowStockCount = medicines.filter(m => m.quantity > 0 && m.quantity < 15).length;
    const outOfStock = medicines.filter(m => m.quantity === 0).length;
    const today = new Date();
    const thirtyDays = new Date(today.getTime() + 30 * 86400000);
    const expiringSoon = medicines.filter(m => {
      const exp = new Date(m.expiryDate);
      return exp > today && exp < thirtyDays;
    }).length;
    const expired = medicines.filter(m => new Date(m.expiryDate) < today).length;
    const totalProfit = Math.round(monthlySales * 0.28);
    return { totalMedicines, totalInventoryValue, todaysSales, monthlySales, lowStockCount, outOfStock, expiringSoon, expired, totalProfit };
  }, [medicines, sales]);

  const state = {
    currentScreen, setCurrentScreen,
    medicines, setMedicines,
    customers, setCustomers,
    suppliers, setSuppliers,
    sales, setSales,
    purchases, setPurchases,
    cart, setCart,
    stats, showToast, onLogout
  };

  return (
    <>
      <AppShell state={state} />
      {toast && (
        <div className={`fixed top-6 right-6 z-[9999] px-5 py-3 rounded-2xl shadow-xl text-white text-sm font-medium flex items-center gap-3 animate-in slide-in-from-right ${
          toast.type === 'success' ? 'bg-emerald-600' : toast.type === 'error' ? 'bg-rose-600' : 'bg-sky-600'
        }`}>
          {toast.type === 'success' ? '✓' : toast.type === 'error' ? '✕' : 'i'} {toast.msg}
        </div>
      )}
    </>
  );
}
