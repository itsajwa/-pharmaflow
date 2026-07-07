'use client';

import { useState } from 'react';
import { AppState } from '../AppShell';
import { Card, CardContent } from '../ui/Card';
import { Plus, Search, Edit3, Trash2, X, Truck, Phone, Mail, MapPin, User } from 'lucide-react';

export default function Suppliers({ state }: { state: AppState }) {
  const { suppliers, setSuppliers, showToast } = state;
  const [search, setSearch] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState<any>(null);
  const [deleteId, setDeleteId] = useState<number | null>(null);

  const filtered = suppliers.filter(s => 
    s.name.toLowerCase().includes(search.toLowerCase()) || 
    s.phone.includes(search)
  );

  const handleSave = (data: any) => {
    if (editing) {
      setSuppliers(prev => prev.map(s => s.id === editing.id ? { ...s, ...data } : s));
      showToast(`Updated ${data.name}`, 'success');
    } else {
      setSuppliers(prev => [{ id: Date.now(), ...data, totalPurchases: 0 }, ...prev]);
      showToast(`Added ${data.name}`, 'success');
    }
    setShowForm(false);
    setEditing(null);
  };

  const handleDelete = () => {
    if (deleteId !== null) {
      const s = suppliers.find(x => x.id === deleteId);
      setSuppliers(prev => prev.filter(x => x.id !== deleteId));
      showToast(`Removed ${s?.name}`, 'success');
      setDeleteId(null);
    }
  };

  return (
    <div className="space-y-4 sm:space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight">Suppliers</h1>
          <p className="text-sm sm:text-base text-slate-500 mt-1">{suppliers.length} registered suppliers</p>
        </div>
        <button 
          onClick={() => { setEditing(null); setShowForm(true); }}
          className="px-4 py-2.5 bg-gradient-to-r from-teal-500 to-sky-500 text-white rounded-2xl text-sm font-medium shadow-lg shadow-teal-500/30 flex items-center gap-2"
        >
          <Plus className="w-4 h-4" /> Add Supplier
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
              placeholder="Search suppliers..."
              className="w-full pl-11 pr-4 py-3 bg-slate-100 rounded-2xl text-sm outline-none focus:ring-2 focus:ring-teal-200"
            />
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filtered.map(s => (
          <Card key={s.id} className="border-0 shadow-sm card-hover">
            <CardContent className="pt-6">
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-14 h-14 bg-gradient-to-br from-orange-400 to-rose-400 rounded-2xl flex items-center justify-center text-white">
                    <Truck className="w-6 h-6" />
                  </div>
                  <div>
                    <div className="font-semibold text-lg">{s.name}</div>
                    <div className="text-xs text-slate-500 flex items-center gap-1 mt-0.5">
                      <User className="w-3 h-3" /> {s.contactPerson}
                    </div>
                  </div>
                </div>
                <div className="flex gap-1">
                  <button onClick={() => { setEditing(s); setShowForm(true); }} className="p-2 hover:bg-slate-100 rounded-lg text-slate-500">
                    <Edit3 className="w-4 h-4" />
                  </button>
                  <button onClick={() => setDeleteId(s.id)} className="p-2 hover:bg-rose-50 rounded-lg text-slate-500 hover:text-rose-600">
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
              <div className="mt-4 space-y-2 text-sm">
                <div className="flex items-center gap-2 text-slate-600"><Phone className="w-3.5 h-3.5 text-slate-400" /> {s.phone}</div>
                <div className="flex items-center gap-2 text-slate-600 truncate"><Mail className="w-3.5 h-3.5 text-slate-400 flex-shrink-0" /> {s.email}</div>
                <div className="flex items-center gap-2 text-slate-600 truncate"><MapPin className="w-3.5 h-3.5 text-slate-400 flex-shrink-0" /> {s.address}</div>
              </div>
              <div className="mt-4 pt-4 border-t flex justify-between items-center">
                <div>
                  <div className="text-xs text-slate-500">Total Business</div>
                  <div className="font-semibold text-lg">Rs. {s.totalPurchases.toLocaleString()}</div>
                </div>
                <button className="px-4 py-2 bg-slate-100 hover:bg-slate-200 rounded-xl text-sm font-medium">
                  View Orders
                </button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {showForm && <SupplierForm supplier={editing} onSave={handleSave} onClose={() => { setShowForm(false); setEditing(null); }} />}

      {deleteId !== null && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4" onClick={() => setDeleteId(null)}>
          <div className="bg-white rounded-3xl max-w-md w-full p-6" onClick={(e) => e.stopPropagation()}>
            <h3 className="text-xl font-semibold">Delete supplier?</h3>
            <p className="text-sm text-slate-500 mt-2">This will remove them from the system.</p>
            <div className="flex justify-end gap-2 mt-6">
              <button onClick={() => setDeleteId(null)} className="px-5 py-2.5 bg-slate-100 rounded-2xl text-sm font-medium">Cancel</button>
              <button onClick={handleDelete} className="px-5 py-2.5 bg-rose-600 text-white rounded-2xl text-sm font-medium">Delete</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function SupplierForm({ supplier, onSave, onClose }: any) {
  const [form, setForm] = useState(supplier || { name: '', contactPerson: '', phone: '', email: '', address: '' });

  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4" onClick={onClose}>
      <div className="bg-white rounded-3xl max-w-lg w-full" onClick={(e) => e.stopPropagation()}>
        <div className="border-b p-6 flex justify-between items-center">
          <h3 className="text-xl font-semibold">{supplier ? 'Edit Supplier' : 'Add Supplier'}</h3>
          <button onClick={onClose} className="p-2 hover:bg-slate-100 rounded-xl"><X className="w-5 h-5" /></button>
        </div>
        <form onSubmit={(e) => { e.preventDefault(); if (form.name) onSave(form); }} className="p-6 space-y-4">
          <div>
            <label className="text-xs font-medium text-slate-600 uppercase tracking-wide">Company Name</label>
            <input required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })}
              className="mt-1.5 w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm outline-none" />
          </div>
          <div>
            <label className="text-xs font-medium text-slate-600 uppercase tracking-wide">Contact Person</label>
            <input value={form.contactPerson} onChange={(e) => setForm({ ...form, contactPerson: e.target.value })}
              className="mt-1.5 w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm outline-none" />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-xs font-medium text-slate-600 uppercase tracking-wide">Phone</label>
              <input value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })}
                className="mt-1.5 w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm outline-none" />
            </div>
            <div>
              <label className="text-xs font-medium text-slate-600 uppercase tracking-wide">Email</label>
              <input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })}
                className="mt-1.5 w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm outline-none" />
            </div>
          </div>
          <div>
            <label className="text-xs font-medium text-slate-600 uppercase tracking-wide">Address</label>
            <textarea rows={2} value={form.address} onChange={(e) => setForm({ ...form, address: e.target.value })}
              className="mt-1.5 w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm outline-none" />
          </div>
          <div className="flex justify-end gap-2 pt-4 border-t">
            <button type="button" onClick={onClose} className="px-5 py-2.5 bg-slate-100 rounded-2xl text-sm font-medium">Cancel</button>
            <button type="submit" className="px-5 py-2.5 bg-gradient-to-r from-teal-500 to-sky-500 text-white rounded-2xl text-sm font-medium">Save</button>
          </div>
        </form>
      </div>
    </div>
  );
}
