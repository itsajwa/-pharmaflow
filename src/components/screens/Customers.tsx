'use client';

import { useState } from 'react';
import { AppState } from '../AppShell';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/Card';
import { Plus, Search, Edit3, Trash2, X, Users, Mail, Phone, MapPin } from 'lucide-react';

export default function Customers({ state }: { state: AppState }) {
  const { customers, setCustomers, showToast } = state;
  const [search, setSearch] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState<any>(null);
  const [deleteId, setDeleteId] = useState<number | null>(null);
  const [viewId, setViewId] = useState<number | null>(null);

  const filtered = customers.filter(c => 
    c.name.toLowerCase().includes(search.toLowerCase()) || 
    c.phone.includes(search) || 
    c.email.toLowerCase().includes(search.toLowerCase())
  );

  const handleSave = (data: any) => {
    if (editing) {
      setCustomers(prev => prev.map(c => c.id === editing.id ? { ...c, ...data } : c));
      showToast(`Updated ${data.name}`, 'success');
    } else {
      const newCustomer = { id: Date.now(), ...data, totalPurchases: 0 };
      setCustomers(prev => [newCustomer, ...prev]);
      showToast(`Added ${data.name}`, 'success');
    }
    setShowForm(false);
    setEditing(null);
  };

  const handleDelete = () => {
    if (deleteId !== null) {
      const c = customers.find(x => x.id === deleteId);
      setCustomers(prev => prev.filter(x => x.id !== deleteId));
      showToast(`Removed ${c?.name}`, 'success');
      setDeleteId(null);
    }
  };

  const viewing = viewId !== null ? customers.find(c => c.id === viewId) : null;

  return (
    <div className="space-y-4 sm:space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight">Customers</h1>
          <p className="text-sm sm:text-base text-slate-500 mt-1">{customers.length} registered customers</p>
        </div>
        <button 
          onClick={() => { setEditing(null); setShowForm(true); }}
          className="px-4 py-2.5 bg-gradient-to-r from-teal-500 to-sky-500 text-white rounded-2xl text-sm font-medium shadow-lg shadow-teal-500/30 flex items-center gap-2"
        >
          <Plus className="w-4 h-4" /> Add Customer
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
              placeholder="Search customers..."
              className="w-full pl-11 pr-4 py-3 bg-slate-100 rounded-2xl text-sm outline-none focus:ring-2 focus:ring-teal-200"
            />
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filtered.map(c => (
          <Card key={c.id} className="border-0 shadow-sm card-hover">
            <CardContent className="pt-6">
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-gradient-to-br from-violet-400 to-fuchsia-400 rounded-2xl flex items-center justify-center text-white font-semibold">
                    {c.name.split(' ').map(n => n[0]).join('').slice(0,2)}
                  </div>
                  <div>
                    <div className="font-semibold">{c.name}</div>
                    <div className="text-xs text-slate-500">ID #{c.id}</div>
                  </div>
                </div>
              </div>
              <div className="mt-4 space-y-2 text-sm">
                <div className="flex items-center gap-2 text-slate-600"><Phone className="w-3.5 h-3.5 text-slate-400" /> {c.phone}</div>
                <div className="flex items-center gap-2 text-slate-600 truncate"><Mail className="w-3.5 h-3.5 text-slate-400 flex-shrink-0" /> {c.email}</div>
                <div className="flex items-center gap-2 text-slate-600 truncate"><MapPin className="w-3.5 h-3.5 text-slate-400 flex-shrink-0" /> {c.address}</div>
              </div>
              <div className="mt-4 pt-4 border-t flex justify-between items-center">
                <div>
                  <div className="text-xs text-slate-500">Total Purchases</div>
                  <div className="font-semibold">Rs. {c.totalPurchases.toLocaleString()}</div>
                </div>
                <div className="flex gap-1">
                  <button onClick={() => setViewId(c.id)} className="p-2 hover:bg-slate-100 rounded-lg text-slate-500" title="View">
                    <Users className="w-4 h-4" />
                  </button>
                  <button onClick={() => { setEditing(c); setShowForm(true); }} className="p-2 hover:bg-slate-100 rounded-lg text-slate-500" title="Edit">
                    <Edit3 className="w-4 h-4" />
                  </button>
                  <button onClick={() => setDeleteId(c.id)} className="p-2 hover:bg-rose-50 rounded-lg text-slate-500 hover:text-rose-600" title="Delete">
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {showForm && <CustomerForm customer={editing} onSave={handleSave} onClose={() => { setShowForm(false); setEditing(null); }} />}
      
      {viewing && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4" onClick={() => setViewId(null)}>
          <div className="bg-white rounded-3xl max-w-lg w-full p-6" onClick={(e) => e.stopPropagation()}>
            <div className="flex justify-between items-start mb-4">
              <div className="flex items-center gap-3">
                <div className="w-14 h-14 bg-gradient-to-br from-violet-400 to-fuchsia-400 rounded-2xl flex items-center justify-center text-white font-semibold text-lg">
                  {viewing.name.split(' ').map(n => n[0]).join('').slice(0,2)}
                </div>
                <div>
                  <h3 className="text-xl font-semibold">{viewing.name}</h3>
                  <p className="text-sm text-slate-500">Customer since 2024</p>
                </div>
              </div>
              <button onClick={() => setViewId(null)} className="p-2 hover:bg-slate-100 rounded-xl"><X className="w-5 h-5" /></button>
            </div>
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div className="bg-slate-50 p-3 rounded-xl"><div className="text-xs text-slate-500">Phone</div><div className="font-medium mt-1">{viewing.phone}</div></div>
              <div className="bg-slate-50 p-3 rounded-xl"><div className="text-xs text-slate-500">Email</div><div className="font-medium mt-1 truncate">{viewing.email}</div></div>
              <div className="bg-slate-50 p-3 rounded-xl col-span-2"><div className="text-xs text-slate-500">Address</div><div className="font-medium mt-1">{viewing.address}</div></div>
              <div className="bg-gradient-to-br from-teal-50 to-sky-50 p-3 rounded-xl col-span-2">
                <div className="text-xs text-slate-500">Total Lifetime Value</div>
                <div className="font-semibold text-xl mt-1">Rs. {viewing.totalPurchases.toLocaleString()}</div>
              </div>
            </div>
            <div className="mt-6">
              <h4 className="font-semibold text-sm mb-3">Recent Purchases</h4>
              <div className="space-y-2">
                <div className="flex justify-between p-3 bg-slate-50 rounded-xl text-sm"><span>Paracetamol 500mg × 3</span><span>Rs. 135</span></div>
                <div className="flex justify-between p-3 bg-slate-50 rounded-xl text-sm"><span>Vitamin D3 × 2</span><span>Rs. 130</span></div>
                <div className="flex justify-between p-3 bg-slate-50 rounded-xl text-sm"><span>Cough Syrup × 1</span><span>Rs. 110</span></div>
              </div>
            </div>
            <button onClick={() => setViewId(null)} className="w-full mt-6 py-2.5 bg-slate-100 rounded-2xl font-medium">Close</button>
          </div>
        </div>
      )}

      {deleteId !== null && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4" onClick={() => setDeleteId(null)}>
          <div className="bg-white rounded-3xl max-w-md w-full p-6" onClick={(e) => e.stopPropagation()}>
            <h3 className="text-xl font-semibold">Delete customer?</h3>
            <p className="text-sm text-slate-500 mt-2">This action cannot be undone.</p>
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

function CustomerForm({ customer, onSave, onClose }: any) {
  const [form, setForm] = useState(customer || { name: '', phone: '', email: '', address: '' });

  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4" onClick={onClose}>
      <div className="bg-white rounded-3xl max-w-lg w-full" onClick={(e) => e.stopPropagation()}>
        <div className="border-b p-6 flex justify-between items-center">
          <h3 className="text-xl font-semibold">{customer ? 'Edit Customer' : 'Add Customer'}</h3>
          <button onClick={onClose} className="p-2 hover:bg-slate-100 rounded-xl"><X className="w-5 h-5" /></button>
        </div>
        <form onSubmit={(e) => { e.preventDefault(); if (form.name) onSave(form); }} className="p-6 space-y-4">
          <div>
            <label className="text-xs font-medium text-slate-600 uppercase tracking-wide">Name</label>
            <input required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })}
              className="mt-1.5 w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm outline-none" />
          </div>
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
