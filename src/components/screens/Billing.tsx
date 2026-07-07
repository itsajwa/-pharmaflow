'use client';

import { useState, useMemo } from 'react';
import { AppState } from '../AppShell';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/Card';
import { Search, Plus, Minus, Trash2, CreditCard, Banknote, Smartphone, Printer, Download, CheckCircle2 } from 'lucide-react';

export default function Billing({ state }: { state: AppState }) {
  const { medicines, setMedicines, cart, setCart, customers, sales, setSales, showToast } = state;
  const [search, setSearch] = useState('');
  const [discount, setDiscount] = useState(0);
  const [tax, setTax] = useState(5);
  const [customerId, setCustomerId] = useState<number | ''>('');
  const [payment, setPayment] = useState<'CASH'|'CARD'|'UPI'>('CASH');
  const [completed, setCompleted] = useState<any>(null);

  const searchResults = useMemo(() => {
    if (!search.trim()) return [];
    const q = search.toLowerCase();
    return medicines.filter(m => 
      m.name.toLowerCase().includes(q) || m.barcode.includes(q) || m.genericName.toLowerCase().includes(q)
    ).slice(0, 6);
  }, [search, medicines]);

  const addToCart = (med: any) => {
    if (med.quantity === 0) {
      showToast('Item is out of stock', 'error');
      return;
    }
    setCart(prev => {
      const existing = prev.find(i => i.medicine.id === med.id);
      if (existing) {
        if (existing.qty >= med.quantity) {
          showToast('Maximum stock reached', 'error');
          return prev;
        }
        return prev.map(i => i.medicine.id === med.id ? { ...i, qty: i.qty + 1 } : i);
      }
      return [...prev, { medicine: med, qty: 1 }];
    });
    setSearch('');
    showToast(`${med.name} added`, 'success');
  };

  const updateQty = (id: number, delta: number) => {
    setCart(prev => prev.map(i => {
      if (i.medicine.id === id) {
        const newQty = i.qty + delta;
        if (newQty < 1) return i;
        if (newQty > i.medicine.quantity) {
          showToast('Maximum stock reached', 'error');
          return i;
        }
        return { ...i, qty: newQty };
      }
      return i;
    }));
  };

  const removeItem = (id: number) => {
    setCart(prev => prev.filter(i => i.medicine.id !== id));
  };

  const subtotal = cart.reduce((s, i) => s + i.medicine.sellingPrice * i.qty, 0);
  const discountAmount = (subtotal * discount) / 100;
  const taxableAmount = subtotal - discountAmount;
  const taxAmount = (taxableAmount * tax) / 100;
  const grandTotal = Math.round(taxableAmount + taxAmount);

  const completeSale = () => {
    if (cart.length === 0) {
      showToast('Cart is empty', 'error');
      return;
    }
    const newSale = {
      id: Date.now(),
      customerName: customerId ? customers.find(c => c.id === customerId)?.name || 'Customer' : 'Walk-in Customer',
      items: cart.map(i => ({ name: i.medicine.name, qty: i.qty, price: i.medicine.sellingPrice })),
      total: grandTotal,
      payment,
      date: 'Today',
      time: new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' }),
    };
    setSales(prev => [newSale, ...prev]);
    // Update inventory
    setMedicines(prev => prev.map(m => {
      const cartItem = cart.find(i => i.medicine.id === m.id);
      if (cartItem) return { ...m, quantity: m.quantity - cartItem.qty };
      return m;
    }));
    setCompleted(newSale);
    setCart([]);
    setDiscount(0);
    setCustomerId('');
    showToast('Sale completed successfully!', 'success');
  };

  if (completed) {
    return (
      <div className="max-w-2xl mx-auto">
        <Card className="border-0 shadow-lg">
          <CardContent className="pt-12 pb-8 text-center">
            <div className="w-20 h-20 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <CheckCircle2 className="w-12 h-12 text-emerald-600" />
            </div>
            <h2 className="text-2xl font-semibold">Sale Completed!</h2>
            <p className="text-slate-500 mt-2">Invoice #{completed.id} has been generated</p>

            <div className="mt-8 bg-slate-50 rounded-2xl p-6 text-left">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <div className="text-xs text-slate-500">Customer</div>
                  <div className="font-medium">{completed.customerName}</div>
                </div>
                <div className="text-right">
                  <div className="text-xs text-slate-500">Payment</div>
                  <div className="font-medium">{completed.payment}</div>
                </div>
              </div>
              <div className="border-t border-dashed pt-4 space-y-2">
                {completed.items.map((i: any, idx: number) => (
                  <div key={idx} className="flex justify-between text-sm">
                    <span>{i.name} × {i.qty}</span>
                    <span className="font-medium">Rs. {i.price * i.qty}</span>
                  </div>
                ))}
              </div>
              <div className="border-t border-dashed pt-4 mt-4">
                <div className="flex justify-between text-lg font-semibold">
                  <span>Total</span>
                  <span>Rs. {completed.total}</span>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 mt-6">
              <button 
                onClick={() => {
                  const w = window.open('', '_blank');
                  if (w) {
                    const items = completed.items.map((i: any) => `<tr><td>${i.name}</td><td style="text-align:center">${i.qty}</td><td style="text-align:right">Rs. ${i.price}</td><td style="text-align:right">Rs. ${i.qty * i.price}</td></tr>`).join('');
                    w.document.write(`<!DOCTYPE html><html><head><title>Invoice #${completed.id}</title><style>body{font-family:system-ui;padding:40px;max-width:800px;margin:0 auto}.header{display:flex;justify-content:space-between;align-items:center;border-bottom:2px solid #14b8a6;padding-bottom:20px;margin-bottom:20px}h1{color:#14b8a6;margin:0}table{width:100%;border-collapse:collapse;margin:20px 0}th,td{padding:12px;text-align:left;border-bottom:1px solid #e2e8f0}th{background:#f1f5f9;font-weight:600}.total{font-size:24px;font-weight:bold;color:#14b8a6;text-align:right;margin-top:20px}</style></head><body><div class="header"><div><h1>PharmaFlow</h1><p>Invoice #${completed.id}</p></div><div><p><strong>Date:</strong> ${new Date().toLocaleDateString()}</p><p><strong>Time:</strong> ${completed.time}</p></div></div><p><strong>Customer:</strong> ${completed.customerName}</p><p><strong>Payment:</strong> ${completed.payment}</p><table><thead><tr><th>Item</th><th style="text-align:center">Qty</th><th style="text-align:right">Price</th><th style="text-align:right">Total</th></tr></thead><tbody>${items}</tbody></table><div class="total">Grand Total: Rs. ${completed.total}</div><p style="margin-top:40px;text-align:center;color:#64748b">Thank you for your purchase!</p></body></html>`);
                    w.document.close();
                    setTimeout(() => w.print(), 500);
                  }
                  showToast('Invoice opened for printing', 'success');
                }}
                className="py-3 bg-slate-100 rounded-2xl font-medium flex items-center justify-center gap-2 hover:bg-slate-200"
              >
                <Printer className="w-4 h-4" /> Print
              </button>
              <button 
                onClick={() => {
                  const content = `PHARMAFLOW INVOICE\n${'='.repeat(50)}\nInvoice #: ${completed.id}\nDate: ${new Date().toLocaleDateString()}\nTime: ${completed.time}\nCustomer: ${completed.customerName}\nPayment: ${completed.payment}\n${'='.repeat(50)}\n\nITEMS:\n${completed.items.map((i: any) => `${i.name}\n  ${i.qty} x Rs. ${i.price} = Rs. ${i.qty * i.price}`).join('\n')}\n\n${'='.repeat(50)}\nGRAND TOTAL: Rs. ${completed.total}\n${'='.repeat(50)}\n\nThank you for your purchase!`;
                  const blob = new Blob([content], { type: 'text/plain' });
                  const url = URL.createObjectURL(blob);
                  const a = document.createElement('a');
                  a.href = url;
                  a.download = `invoice-${completed.id}.txt`;
                  a.click();
                  URL.revokeObjectURL(url);
                  showToast('Invoice downloaded', 'success');
                }}
                className="py-3 bg-slate-100 rounded-2xl font-medium flex items-center justify-center gap-2 hover:bg-slate-200"
              >
                <Download className="w-4 h-4" /> PDF
              </button>
            </div>
            <button 
              onClick={() => setCompleted(null)}
              className="w-full mt-3 py-3 bg-gradient-to-r from-teal-500 to-sky-500 text-white rounded-2xl font-medium"
            >
              New Sale
            </button>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="space-y-4 sm:space-y-6">
      <div>
        <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight">Point of Sale</h1>
        <p className="text-sm sm:text-base text-slate-500 mt-1">Fast checkout with real-time stock updates</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-6">
        {/* Left: Medicine picker */}
        <div className="lg:col-span-2 space-y-3 sm:space-y-4">
          <Card className="border-0 shadow-sm">
            <CardContent className="pt-6 pb-6">
              <label className="text-xs font-medium text-slate-600 uppercase tracking-wide">Search Medicine or Scan Barcode</label>
              <div className="relative mt-2">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                <input
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Type medicine name, generic name or barcode..."
                  autoFocus
                  className="w-full pl-12 pr-4 py-3.5 bg-slate-50 border border-slate-200 rounded-2xl text-sm outline-none focus:ring-2 focus:ring-teal-200"
                />
              </div>
              {searchResults.length > 0 && (
                <div className="mt-2 bg-white border border-slate-200 rounded-2xl shadow-xl overflow-hidden">
                  {searchResults.map(m => (
                    <button 
                      key={m.id}
                      onClick={() => addToCart(m)}
                      className="w-full flex items-center gap-3 p-3 hover:bg-slate-50 border-b last:border-0 text-left"
                    >
                      <div className="w-10 h-10 bg-gradient-to-br from-teal-100 to-sky-100 rounded-xl flex items-center justify-center flex-shrink-0">
                        <Plus className="w-4 h-4 text-teal-600" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="font-medium text-sm">{m.name}</div>
                        <div className="text-xs text-slate-500">{m.company} • Stock: {m.quantity}</div>
                      </div>
                      <div className="font-semibold">Rs. {m.sellingPrice}</div>
                    </button>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>

          <Card className="border-0 shadow-sm">
            <CardHeader>
              <CardTitle>Quick Add (Popular)</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                {medicines.slice(0, 6).map(m => (
                  <button 
                    key={m.id}
                    onClick={() => addToCart(m)}
                    disabled={m.quantity === 0}
                    className="p-3 bg-slate-50 hover:bg-teal-50 hover:border-teal-200 border border-slate-200 rounded-2xl text-left transition disabled:opacity-50"
                  >
                    <div className="font-medium text-sm truncate">{m.name}</div>
                    <div className="flex justify-between items-center mt-1">
                      <span className="text-xs text-slate-500">{m.quantity} left</span>
                      <span className="text-sm font-semibold text-teal-600">Rs. {m.sellingPrice}</span>
                    </div>
                  </button>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Right: Cart & Checkout */}
        <div className="space-y-4">
          <Card className="border-0 shadow-sm">
            <CardHeader className="flex-row items-center justify-between">
              <CardTitle>Cart ({cart.length})</CardTitle>
              {cart.length > 0 && (
                <button onClick={() => setCart([])} className="text-xs text-rose-600 hover:underline">Clear</button>
              )}
            </CardHeader>
            <CardContent>
              {cart.length === 0 ? (
                <div className="text-center py-8 text-slate-400 text-sm">
                  Cart is empty.<br/>Add medicines to begin.
                </div>
              ) : (
                <div className="space-y-2 max-h-64 overflow-y-auto">
                  {cart.map(i => (
                    <div key={i.medicine.id} className="p-3 bg-slate-50 rounded-xl">
                      <div className="flex justify-between items-start gap-2">
                        <div className="flex-1 min-w-0">
                          <div className="font-medium text-sm truncate">{i.medicine.name}</div>
                          <div className="text-xs text-slate-500">Rs. {i.medicine.sellingPrice} each</div>
                        </div>
                        <button onClick={() => removeItem(i.medicine.id)} className="text-slate-400 hover:text-rose-600">
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                      <div className="flex items-center justify-between mt-2">
                        <div className="flex items-center gap-1">
                          <button onClick={() => updateQty(i.medicine.id, -1)} className="w-7 h-7 bg-white rounded-lg border flex items-center justify-center">
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="w-10 text-center text-sm font-medium">{i.qty}</span>
                          <button onClick={() => updateQty(i.medicine.id, 1)} className="w-7 h-7 bg-white rounded-lg border flex items-center justify-center">
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>
                        <div className="font-semibold text-sm">Rs. {i.medicine.sellingPrice * i.qty}</div>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {cart.length > 0 && (
                <div className="mt-4 pt-4 border-t space-y-3">
                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label className="text-xs text-slate-500">Customer</label>
                      <select 
                        value={customerId}
                        onChange={(e) => setCustomerId(e.target.value ? Number(e.target.value) : '')}
                        className="w-full mt-1 px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs outline-none"
                      >
                        <option value="">Walk-in</option>
                        {customers.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
                      </select>
                    </div>
                    <div>
                      <label className="text-xs text-slate-500">Discount %</label>
                      <input 
                        type="number" 
                        value={discount}
                        onChange={(e) => setDiscount(Number(e.target.value))}
                        min="0" max="100"
                        className="w-full mt-1 px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs outline-none"
                      />
                    </div>
                  </div>

                  <div className="text-sm space-y-1">
                    <div className="flex justify-between"><span className="text-slate-500">Subtotal</span><span>Rs. {subtotal}</span></div>
                    <div className="flex justify-between"><span className="text-slate-500">Discount ({discount}%)</span><span>-Rs. {discountAmount.toFixed(0)}</span></div>
                    <div className="flex justify-between"><span className="text-slate-500">Tax ({tax}%)</span><span>+Rs. {taxAmount.toFixed(0)}</span></div>
                    <div className="flex justify-between font-semibold text-lg pt-2 border-t"><span>Total</span><span>Rs. {grandTotal}</span></div>
                  </div>

                  <div className="grid grid-cols-3 gap-2 pt-2">
                    <button onClick={() => setPayment('CASH')} className={`py-2 rounded-xl text-xs font-medium flex items-center justify-center gap-1 ${payment==='CASH' ? 'bg-emerald-100 text-emerald-700 border-emerald-200 border' : 'bg-slate-100'}`}>
                      <Banknote className="w-3 h-3" /> Cash
                    </button>
                    <button onClick={() => setPayment('CARD')} className={`py-2 rounded-xl text-xs font-medium flex items-center justify-center gap-1 ${payment==='CARD' ? 'bg-sky-100 text-sky-700 border-sky-200 border' : 'bg-slate-100'}`}>
                      <CreditCard className="w-3 h-3" /> Card
                    </button>
                    <button onClick={() => setPayment('UPI')} className={`py-2 rounded-xl text-xs font-medium flex items-center justify-center gap-1 ${payment==='UPI' ? 'bg-violet-100 text-violet-700 border-violet-200 border' : 'bg-slate-100'}`}>
                      <Smartphone className="w-3 h-3" /> UPI
                    </button>
                  </div>

                  <button 
                    onClick={completeSale}
                    className="w-full py-3 bg-gradient-to-r from-teal-500 to-sky-500 text-white rounded-2xl font-medium shadow-lg shadow-teal-500/30 mt-2"
                  >
                    Complete Sale • Rs. {grandTotal}
                  </button>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
