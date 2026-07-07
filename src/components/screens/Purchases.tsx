'use client';

import { useState } from 'react';
import { AppState } from '../AppShell';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/Card';
import { Plus, Search, X, Package, Truck, Download } from 'lucide-react';

export default function Purchases({ state }: { state: AppState }) {
  const { purchases, setPurchases, suppliers, medicines, setMedicines, showToast } = state;
  const [showForm, setShowForm] = useState(false);
  const [search, setSearch] = useState('');

  const filtered = purchases.filter(p => 
    p.supplierName.toLowerCase().includes(search.toLowerCase()) ||
    p.items.some(i => i.name.toLowerCase().includes(search.toLowerCase()))
  );

  const handleNewPurchase = (data: any) => {
    const supplier = suppliers.find(s => s.id === data.supplierId);
    const newPurchase = {
      id: Date.now(),
      supplierName: supplier?.name || 'Unknown',
      items: data.items,
      total: data.items.reduce((s: number, i: any) => s + i.qty * i.price, 0),
      date: 'Just now'
    };
    setPurchases(prev => [newPurchase, ...prev]);
    // Update inventory
    setMedicines(prev => prev.map(m => {
      const item = data.items.find((i: any) => i.medicineId === m.id);
      if (item) return { ...m, quantity: m.quantity + item.qty };
      return m;
    }));
    showToast('Purchase recorded & inventory updated', 'success');
    setShowForm(false);
  };

  return (
    <div className="space-y-4 sm:space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight">Purchases</h1>
          <p className="text-sm sm:text-base text-slate-500 mt-1">{purchases.length} purchase records</p>
        </div>
        <button 
          onClick={() => setShowForm(true)}
          className="px-4 py-2.5 bg-gradient-to-r from-teal-500 to-sky-500 text-white rounded-2xl text-sm font-medium shadow-lg shadow-teal-500/30 flex items-center gap-2"
        >
          <Plus className="w-4 h-4" /> New Purchase
        </button>
      </div>

      <Card className="border-0 shadow-sm">
        <CardContent className="pt-6 pb-6">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search purchases..."
              className="w-full pl-11 pr-4 py-3 bg-slate-100 rounded-2xl text-sm outline-none focus:ring-2 focus:ring-teal-200"
            />
          </div>
        </CardContent>
      </Card>

      <div className="space-y-4">
        {filtered.map(p => (
          <Card key={p.id} className="border-0 shadow-sm">
            <CardContent className="pt-6">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-orange-400 to-rose-400 rounded-2xl flex items-center justify-center text-white">
                    <Truck className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="font-semibold">PO #{p.id}</div>
                    <div className="text-sm text-slate-500">{p.supplierName} • {p.date}</div>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="text-right">
                    <div className="text-xs text-slate-500">Total</div>
                    <div className="font-semibold text-lg">Rs. {p.total.toLocaleString()}</div>
                  </div>
                  <button className="p-2 hover:bg-slate-100 rounded-xl text-slate-500">
                    <Download className="w-4 h-4" />
                  </button>
                </div>
              </div>
              <div className="mt-4 pt-4 border-t">
                <div className="text-xs font-medium text-slate-500 uppercase mb-2">Items Received ({p.items.length})</div>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
                  {p.items.map((i, idx) => (
                    <div key={idx} className="p-3 bg-slate-50 rounded-xl text-sm">
                      <div className="font-medium truncate">{i.name}</div>
                      <div className="text-xs text-slate-500 mt-0.5">{i.qty} × Rs. {i.price}</div>
                    </div>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {showForm && <PurchaseForm suppliers={suppliers} medicines={medicines} onSave={handleNewPurchase} onClose={() => setShowForm(false)} />}
    </div>
  );
}

function PurchaseForm({ suppliers, medicines, onSave, onClose }: any) {
  const [supplierId, setSupplierId] = useState(suppliers[0]?.id || 1);
  const [items, setItems] = useState([{ medicineId: medicines[0]?.id, qty: 10, price: medicines[0]?.purchasePrice || 0 }]);

  const addItem = () => {
    setItems([...items, { medicineId: medicines[0]?.id, qty: 10, price: medicines[0]?.purchasePrice || 0 }]);
  };

  const updateItem = (idx: number, key: string, val: any) => {
    setItems(items.map((i, iIdx) => iIdx === idx ? { ...i, [key]: val } : i));
  };

  const removeItem = (idx: number) => {
    if (items.length > 1) setItems(items.filter((_, iIdx) => iIdx !== idx));
  };

  const total = items.reduce((s, i) => s + i.qty * i.price, 0);

  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4" onClick={onClose}>
      <div className="bg-white rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
        <div className="border-b p-6 flex justify-between items-center">
          <h3 className="text-xl font-semibold">Record Purchase</h3>
          <button onClick={onClose} className="p-2 hover:bg-slate-100 rounded-xl"><X className="w-5 h-5" /></button>
        </div>
        <form onSubmit={(e) => { e.preventDefault(); onSave({ supplierId, items: items.map(i => ({ ...i, name: medicines.find((m: any) => m.id === i.medicineId)?.name })) }); }} className="p-6">
          <div>
            <label className="text-xs font-medium text-slate-600 uppercase tracking-wide">Supplier</label>
            <select value={supplierId} onChange={(e) => setSupplierId(Number(e.target.value))}
              className="mt-1.5 w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm outline-none">
              {suppliers.map((s: any) => <option key={s.id} value={s.id}>{s.name}</option>)}
            </select>
          </div>

          <div className="mt-4">
            <div className="flex justify-between items-center mb-2">
              <label className="text-xs font-medium text-slate-600 uppercase tracking-wide">Items</label>
              <button type="button" onClick={addItem} className="text-xs text-teal-600 hover:underline">+ Add Item</button>
            </div>
            <div className="space-y-2">
              {items.map((item, idx) => (
                <div key={idx} className="flex gap-2 p-2 bg-slate-50 rounded-xl">
                  <select value={item.medicineId} onChange={(e) => updateItem(idx, 'medicineId', Number(e.target.value))}
                    className="flex-1 px-3 py-2 bg-white border border-slate-200 rounded-lg text-sm outline-none">
                    {medicines.map((m: any) => <option key={m.id} value={m.id}>{m.name}</option>)}
                  </select>
                  <input type="number" value={item.qty} onChange={(e) => updateItem(idx, 'qty', Number(e.target.value))} min="1"
                    className="w-20 px-3 py-2 bg-white border border-slate-200 rounded-lg text-sm outline-none" placeholder="Qty" />
                  <input type="number" value={item.price} onChange={(e) => updateItem(idx, 'price', Number(e.target.value))} min="0"
                    className="w-24 px-3 py-2 bg-white border border-slate-200 rounded-lg text-sm outline-none" placeholder="Price" />
                  <button type="button" onClick={() => removeItem(idx)} className="px-2 text-rose-500 hover:bg-rose-50 rounded-lg">
                    <X className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-4 p-4 bg-teal-50 rounded-xl flex justify-between items-center">
            <div className="text-sm font-medium text-teal-700">Total Purchase</div>
            <div className="text-2xl font-semibold text-teal-700">Rs. {total.toLocaleString()}</div>
          </div>

          <div className="flex justify-end gap-2 mt-6 pt-6 border-t">
            <button type="button" onClick={onClose} className="px-5 py-2.5 bg-slate-100 rounded-2xl text-sm font-medium">Cancel</button>
            <button type="submit" className="px-5 py-2.5 bg-gradient-to-r from-teal-500 to-sky-500 text-white rounded-2xl text-sm font-medium">
              Save & Update Inventory
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
