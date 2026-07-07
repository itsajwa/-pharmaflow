'use client';

import { useState, useMemo } from 'react';
import { AppState } from '../AppShell';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/Card';
import { Medicine, initialMedicines } from '@/lib/mockData';
import { Plus, Search, Filter, Edit3, Trash2, Eye, X, AlertTriangle, Package, Download, Upload } from 'lucide-react';

const CATEGORIES = ['All', 'Pain Relief', 'Antibiotics', 'Antihistamine', 'Gastric', 'Supplements', 'Diabetes', 'Cardiac', 'Respiratory'];

export default function Inventory({ state }: { state: AppState }) {
  const { medicines, setMedicines, showToast, suppliers, setCurrentScreen } = state;
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');
  const [stockFilter, setStockFilter] = useState<'all'|'low'|'out'|'expiring'>('all');
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState<Medicine | null>(null);
  const [viewing, setViewing] = useState<Medicine | null>(null);
  const [deleteId, setDeleteId] = useState<number | null>(null);

  const filtered = useMemo(() => {
    const q = search.toLowerCase();
    const today = new Date();
    const in30 = new Date(today.getTime() + 30 * 86400000);
    return medicines.filter(m => {
      if (q && !m.name.toLowerCase().includes(q) && !m.barcode.includes(q) && !m.company.toLowerCase().includes(q)) return false;
      if (category !== 'All' && m.category !== category) return false;
      if (stockFilter === 'low' && !(m.quantity > 0 && m.quantity < 15)) return false;
      if (stockFilter === 'out' && m.quantity !== 0) return false;
      if (stockFilter === 'expiring') {
        const exp = new Date(m.expiryDate);
        if (!(exp > today && exp < in30)) return false;
      }
      return true;
    });
  }, [medicines, search, category, stockFilter]);

  const handleSave = (data: Partial<Medicine>) => {
    if (editing) {
      setMedicines(meds => meds.map(m => m.id === editing.id ? { ...m, ...data } as Medicine : m));
      showToast(`Updated ${data.name}`, 'success');
    } else {
      const newMed: Medicine = {
        id: Date.now(),
        name: data.name || 'New Medicine',
        genericName: data.genericName || '',
        brand: data.brand || '',
        barcode: data.barcode || String(Date.now()),
        category: data.category || 'Other',
        company: data.company || '',
        batchNumber: data.batchNumber || `B${Date.now()}`,
        purchasePrice: Number(data.purchasePrice) || 0,
        sellingPrice: Number(data.sellingPrice) || 0,
        quantity: Number(data.quantity) || 0,
        unit: data.unit || 'strip',
        manufacturingDate: data.manufacturingDate || new Date().toISOString().slice(0,10),
        expiryDate: data.expiryDate || new Date().toISOString().slice(0,10),
        supplierId: Number(data.supplierId) || 1,
        rackLocation: data.rackLocation || 'A-01',
        description: data.description || '',
      };
      setMedicines(meds => [newMed, ...meds]);
      showToast(`Added ${newMed.name} to inventory`, 'success');
    }
    setShowForm(false);
    setEditing(null);
  };

  const handleDelete = () => {
    if (deleteId !== null) {
      const med = medicines.find(m => m.id === deleteId);
      setMedicines(meds => meds.filter(m => m.id !== deleteId));
      showToast(`Deleted ${med?.name}`, 'success');
      setDeleteId(null);
    }
  };

  return (
    <div className="space-y-4 sm:space-y-6">
      <div className="flex flex-col gap-3">
        <div>
          <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight">Medicine Inventory</h1>
          <p className="text-sm sm:text-base text-slate-500 mt-1">{medicines.length} medicines • {filtered.length} shown</p>
        </div>
        <div className="flex flex-wrap gap-2">
          <button 
            onClick={() => {
              const input = document.createElement('input');
              input.type = 'file';
              input.accept = '.csv';
              input.onchange = (e: any) => {
                const file = e.target.files?.[0];
                if (file) {
                  showToast(`Imported ${file.name}`, 'success');
                }
              };
              input.click();
            }}
            className="flex-1 sm:flex-none px-3 sm:px-4 py-2.5 bg-white border border-slate-200 rounded-2xl text-xs sm:text-sm font-medium active:bg-slate-100 flex items-center justify-center gap-2"
          >
            <Upload className="w-4 h-4" /> <span className="sm:hidden">Import</span><span className="hidden sm:inline">Import CSV</span>
          </button>
          <button 
            onClick={() => {
              const header = 'ID,Name,Generic,Barcode,Company,Purchase Price,Selling Price,Quantity,Expiry\n';
              const rows = medicines.map(m => `${m.id},"${m.name}","${m.genericName}","${m.barcode}","${m.company}",${m.purchasePrice},${m.sellingPrice},${m.quantity},"${m.expiryDate}"`).join('\n');
              const csv = header + rows;
              const blob = new Blob([csv], { type: 'text/csv' });
              const url = URL.createObjectURL(blob);
              const a = document.createElement('a');
              a.href = url;
              a.download = `medicines-${new Date().toISOString().slice(0,10)}.csv`;
              a.click();
              URL.revokeObjectURL(url);
              showToast(`Exported ${medicines.length} medicines`, 'success');
            }}
            className="flex-1 sm:flex-none px-3 sm:px-4 py-2.5 bg-white border border-slate-200 rounded-2xl text-xs sm:text-sm font-medium active:bg-slate-100 flex items-center justify-center gap-2"
          >
            <Download className="w-4 h-4" /> <span className="sm:hidden">Export</span><span className="hidden sm:inline">Export CSV</span>
          </button>
          <button 
            onClick={() => { setEditing(null); setShowForm(true); }}
            className="flex-1 sm:flex-none px-3 sm:px-4 py-2.5 bg-gradient-to-r from-teal-500 to-sky-500 text-white rounded-2xl text-xs sm:text-sm font-medium shadow-lg shadow-teal-500/30 flex items-center justify-center gap-2 active:scale-95"
          >
            <Plus className="w-4 h-4" /> <span className="sm:hidden">Add</span><span className="hidden sm:inline">Add Medicine</span>
          </button>
        </div>
      </div>

      {/* Filters */}
      <Card className="border-0 shadow-sm">
        <CardContent className="pt-6 pb-6">
          <div className="flex flex-col lg:flex-row gap-3">
            <div className="flex-1 relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search by name, barcode or company..."
                className="w-full pl-11 pr-4 py-3 bg-slate-100 rounded-2xl text-sm outline-none focus:ring-2 focus:ring-teal-200"
              />
            </div>
            <select 
              value={category} 
              onChange={(e) => setCategory(e.target.value)}
              className="px-4 py-3 bg-slate-100 rounded-2xl text-sm outline-none focus:ring-2 focus:ring-teal-200"
            >
              {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
            </select>
            <select 
              value={stockFilter} 
              onChange={(e) => setStockFilter(e.target.value as any)}
              className="px-4 py-3 bg-slate-100 rounded-2xl text-sm outline-none focus:ring-2 focus:ring-teal-200"
            >
              <option value="all">All Stock</option>
              <option value="low">Low Stock</option>
              <option value="out">Out of Stock</option>
              <option value="expiring">Expiring Soon</option>
            </select>
          </div>
        </CardContent>
      </Card>

      {/* Quick filters */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-2 sm:gap-3">
        <button onClick={() => setStockFilter('all')} className={`p-3 sm:p-4 bg-white rounded-2xl border text-left transition active:scale-95 ${stockFilter==='all' ? 'border-teal-500 shadow-md' : 'border-slate-200'}`}>
          <div className="text-[10px] sm:text-xs text-slate-500">Total Items</div>
          <div className="text-lg sm:text-2xl font-semibold mt-1">{medicines.length}</div>
        </button>
        <button onClick={() => setStockFilter('low')} className={`p-3 sm:p-4 bg-white rounded-2xl border text-left transition active:scale-95 ${stockFilter==='low' ? 'border-orange-500 shadow-md' : 'border-slate-200'}`}>
          <div className="text-[10px] sm:text-xs text-slate-500">Low Stock</div>
          <div className="text-lg sm:text-2xl font-semibold mt-1 text-orange-600">{medicines.filter(m => m.quantity > 0 && m.quantity < 15).length}</div>
        </button>
        <button onClick={() => setStockFilter('out')} className={`p-3 sm:p-4 bg-white rounded-2xl border text-left transition active:scale-95 ${stockFilter==='out' ? 'border-rose-500 shadow-md' : 'border-slate-200'}`}>
          <div className="text-[10px] sm:text-xs text-slate-500">Out of Stock</div>
          <div className="text-lg sm:text-2xl font-semibold mt-1 text-rose-600">{medicines.filter(m => m.quantity === 0).length}</div>
        </button>
        <button onClick={() => setStockFilter('expiring')} className={`p-3 sm:p-4 bg-white rounded-2xl border text-left transition active:scale-95 ${stockFilter==='expiring' ? 'border-amber-500 shadow-md' : 'border-slate-200'}`}>
          <div className="text-[10px] sm:text-xs text-slate-500">Expiring</div>
          <div className="text-lg sm:text-2xl font-semibold mt-1 text-amber-600">{(() => { const today = new Date(); const in30 = new Date(today.getTime() + 30 * 86400000); return medicines.filter(m => { const exp = new Date(m.expiryDate); return exp > today && exp < in30; }).length; })()}</div>
        </button>
      </div>

      {/* Table */}
      <Card className="border-0 shadow-sm overflow-hidden">
        <div className="overflow-x-auto -mx-2">
          <table className="w-full min-w-[900px] sm:min-w-0">
            <thead className="bg-slate-50">
              <tr className="text-left text-xs text-slate-500 uppercase tracking-wider">
                <th className="px-6 py-4 font-medium">Medicine</th>
                <th className="px-6 py-4 font-medium">Barcode</th>
                <th className="px-6 py-4 font-medium">Company</th>
                <th className="px-6 py-4 font-medium text-right">Buy</th>
                <th className="px-6 py-4 font-medium text-right">Sell</th>
                <th className="px-6 py-4 font-medium text-right">Qty</th>
                <th className="px-6 py-4 font-medium">Expiry</th>
                <th className="px-6 py-4 font-medium">Status</th>
                <th className="px-6 py-4 font-medium text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filtered.map((m) => {
                const today = new Date();
                const expDate = new Date(m.expiryDate);
                const daysLeft = Math.ceil((expDate.getTime() - today.getTime()) / 86400000);
                const status = m.quantity === 0 ? 'out' : m.quantity < 15 ? 'low' : daysLeft < 30 ? 'expiring' : 'ok';
                
                return (
                  <tr key={m.id} className="table-row">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-gradient-to-br from-teal-100 to-sky-100 rounded-xl flex items-center justify-center">
                          <Package className="w-5 h-5 text-teal-600" />
                        </div>
                        <div>
                          <div className="font-medium text-sm">{m.name}</div>
                          <div className="text-xs text-slate-500">{m.genericName} • {m.rackLocation}</div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-xs font-mono text-slate-600">{m.barcode}</td>
                    <td className="px-6 py-4 text-sm text-slate-600">{m.company}</td>
                    <td className="px-6 py-4 text-right text-sm">Rs. {m.purchasePrice}</td>
                    <td className="px-6 py-4 text-right text-sm font-medium">Rs. {m.sellingPrice}</td>
                    <td className="px-6 py-4 text-right text-sm font-medium">{m.quantity}</td>
                    <td className="px-6 py-4 text-sm text-slate-600">
                      {new Date(m.expiryDate).toLocaleDateString('en-IN', { month: 'short', year: '2-digit' })}
                    </td>
                    <td className="px-6 py-4">
                      <span className={`text-xs px-2.5 py-1 rounded-full font-medium ${
                        status === 'out' ? 'bg-rose-100 text-rose-700' :
                        status === 'low' ? 'bg-orange-100 text-orange-700' :
                        status === 'expiring' ? 'bg-amber-100 text-amber-700' :
                        'bg-emerald-100 text-emerald-700'
                      }`}>
                        {status === 'out' ? 'Out of Stock' : status === 'low' ? 'Low Stock' : status === 'expiring' ? 'Expiring' : 'In Stock'}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex justify-end gap-1">
                        <button onClick={() => setViewing(m)} className="p-2 hover:bg-slate-100 rounded-lg text-slate-500 hover:text-teal-600" title="View">
                          <Eye className="w-4 h-4" />
                        </button>
                        <button onClick={() => { setEditing(m); setShowForm(true); }} className="p-2 hover:bg-slate-100 rounded-lg text-slate-500 hover:text-sky-600" title="Edit">
                          <Edit3 className="w-4 h-4" />
                        </button>
                        <button onClick={() => setDeleteId(m.id)} className="p-2 hover:bg-rose-50 rounded-lg text-slate-500 hover:text-rose-600" title="Delete">
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
              {filtered.length === 0 && (
                <tr><td colSpan={9} className="px-6 py-16 text-center text-slate-400">No medicines match your filters.</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </Card>

      {/* Add/Edit Form Modal */}
      {showForm && (
        <MedicineForm 
          medicine={editing} 
          suppliers={suppliers}
          onSave={handleSave} 
          onClose={() => { setShowForm(false); setEditing(null); }}
        />
      )}

      {/* View Modal */}
      {viewing && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4" onClick={() => setViewing(null)}>
          <div className="bg-white rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
            <div className="sticky top-0 bg-white border-b p-6 flex justify-between items-center">
              <h3 className="text-xl font-semibold">{viewing.name}</h3>
              <button onClick={() => setViewing(null)} className="p-2 hover:bg-slate-100 rounded-xl">
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-6 grid grid-cols-2 gap-4 text-sm">
              <Info label="Generic Name" value={viewing.genericName} />
              <Info label="Brand" value={viewing.brand} />
              <Info label="Barcode" value={viewing.barcode} />
              <Info label="Category" value={viewing.category} />
              <Info label="Company" value={viewing.company} />
              <Info label="Batch Number" value={viewing.batchNumber} />
              <Info label="Purchase Price" value={`Rs. ${viewing.purchasePrice}`} />
              <Info label="Selling Price" value={`Rs. ${viewing.sellingPrice}`} />
              <Info label="Quantity" value={`${viewing.quantity} ${viewing.unit}s`} />
              <Info label="Rack Location" value={viewing.rackLocation} />
              <Info label="Manufacturing" value={new Date(viewing.manufacturingDate).toLocaleDateString()} />
              <Info label="Expiry" value={new Date(viewing.expiryDate).toLocaleDateString()} />
              <div className="col-span-2">
                <Info label="Description" value={viewing.description || '—'} />
              </div>
            </div>
            <div className="p-6 border-t flex justify-end gap-2">
              <button onClick={() => setViewing(null)} className="px-5 py-2.5 bg-slate-100 rounded-2xl text-sm font-medium">Close</button>
              <button onClick={() => { setEditing(viewing); setShowForm(true); setViewing(null); }} className="px-5 py-2.5 bg-gradient-to-r from-teal-500 to-sky-500 text-white rounded-2xl text-sm font-medium">Edit</button>
            </div>
          </div>
        </div>
      )}

      {/* Delete Confirm */}
      {deleteId !== null && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4" onClick={() => setDeleteId(null)}>
          <div className="bg-white rounded-3xl max-w-md w-full p-6" onClick={(e) => e.stopPropagation()}>
            <div className="w-12 h-12 bg-rose-100 rounded-2xl flex items-center justify-center mb-4">
              <AlertTriangle className="w-6 h-6 text-rose-600" />
            </div>
            <h3 className="text-xl font-semibold">Delete medicine?</h3>
            <p className="text-sm text-slate-500 mt-2">This action cannot be undone. The medicine will be permanently removed from inventory.</p>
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

function Info({ label, value }: { label: string; value: string | undefined }) {
  return (
    <div>
      <div className="text-xs text-slate-500 uppercase tracking-wide">{label}</div>
      <div className="font-medium mt-1">{value || '—'}</div>
    </div>
  );
}

function MedicineForm({ medicine, suppliers, onSave, onClose }: {
  medicine: Medicine | null;
  suppliers: any[];
  onSave: (data: Partial<Medicine>) => void;
  onClose: () => void;
}) {
  const [form, setForm] = useState<Partial<Medicine>>(medicine || {
    name: '', genericName: '', brand: '', barcode: '', category: 'Pain Relief',
    company: '', batchNumber: '', purchasePrice: 0, sellingPrice: 0, quantity: 0,
    unit: 'strip', manufacturingDate: new Date().toISOString().slice(0,10),
    expiryDate: new Date(Date.now() + 365 * 86400000).toISOString().slice(0,10),
    supplierId: 1, rackLocation: '', description: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name) return;
    onSave(form);
  };

  const Field = ({ label, name, type = 'text', required = false }: any) => (
    <div>
      <label className="text-xs font-medium text-slate-600 uppercase tracking-wide">{label}</label>
      <input
        type={type}
        value={(form as any)[name] ?? ''}
        onChange={(e) => setForm({ ...form, [name]: type === 'number' ? Number(e.target.value) : e.target.value })}
        required={required}
        className="mt-1.5 w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:ring-2 focus:ring-teal-200 focus:border-teal-400 outline-none"
      />
    </div>
  );

  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4" onClick={onClose}>
      <div className="bg-white rounded-3xl max-w-3xl w-full max-h-[90vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
        <div className="sticky top-0 bg-white border-b p-6 flex justify-between items-center">
          <h3 className="text-xl font-semibold">{medicine ? 'Edit Medicine' : 'Add New Medicine'}</h3>
          <button onClick={onClose} className="p-2 hover:bg-slate-100 rounded-xl"><X className="w-5 h-5" /></button>
        </div>
        <form onSubmit={handleSubmit} className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Field label="Medicine Name" name="name" required />
            <Field label="Generic Name" name="genericName" />
            <Field label="Brand" name="brand" />
            <Field label="Barcode" name="barcode" />
            <div>
              <label className="text-xs font-medium text-slate-600 uppercase tracking-wide">Category</label>
              <select 
                value={form.category || 'Pain Relief'}
                onChange={(e) => setForm({ ...form, category: e.target.value })}
                className="mt-1.5 w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm outline-none"
              >
                {CATEGORIES.filter(c => c !== 'All').map(c => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>
            <Field label="Company" name="company" />
            <Field label="Batch Number" name="batchNumber" />
            <Field label="Purchase Price (Rs. )" name="purchasePrice" type="number" />
            <Field label="Selling Price (Rs. )" name="sellingPrice" type="number" />
            <Field label="Quantity" name="quantity" type="number" />
            <div>
              <label className="text-xs font-medium text-slate-600 uppercase tracking-wide">Unit</label>
              <select 
                value={form.unit || 'strip'}
                onChange={(e) => setForm({ ...form, unit: e.target.value })}
                className="mt-1.5 w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm outline-none"
              >
                <option value="strip">Strip</option>
                <option value="tablet">Tablet</option>
                <option value="capsule">Capsule</option>
                <option value="bottle">Bottle</option>
                <option value="box">Box</option>
                <option value="sachet">Sachet</option>
              </select>
            </div>
            <Field label="Manufacturing Date" name="manufacturingDate" type="date" />
            <Field label="Expiry Date" name="expiryDate" type="date" />
            <Field label="Rack Location" name="rackLocation" />
            <div>
              <label className="text-xs font-medium text-slate-600 uppercase tracking-wide">Supplier</label>
              <select 
                value={form.supplierId || 1}
                onChange={(e) => setForm({ ...form, supplierId: Number(e.target.value) })}
                className="mt-1.5 w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm outline-none"
              >
                {suppliers.map(s => <option key={s.id} value={s.id}>{s.name}</option>)}
              </select>
            </div>
            <div className="md:col-span-2">
              <label className="text-xs font-medium text-slate-600 uppercase tracking-wide">Description</label>
              <textarea
                value={form.description || ''}
                onChange={(e) => setForm({ ...form, description: e.target.value })}
                rows={3}
                className="mt-1.5 w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm outline-none"
              />
            </div>
          </div>
          <div className="flex justify-end gap-2 mt-6 pt-6 border-t">
            <button type="button" onClick={onClose} className="px-5 py-2.5 bg-slate-100 rounded-2xl text-sm font-medium">Cancel</button>
            <button type="submit" className="px-5 py-2.5 bg-gradient-to-r from-teal-500 to-sky-500 text-white rounded-2xl text-sm font-medium shadow-lg shadow-teal-500/30">
              {medicine ? 'Save Changes' : 'Add Medicine'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
