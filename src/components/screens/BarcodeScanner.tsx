'use client';

import { useState } from 'react';
import { AppState } from '../AppShell';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/Card';
import { ScanBarcode, Search, Check, X, Package, Plus } from 'lucide-react';

export default function BarcodeScanner({ state }: { state: AppState }) {
  const { medicines, showToast, setCart, setCurrentScreen } = state;
  const [input, setInput] = useState('');
  const [scanned, setScanned] = useState<any | null>(null);
  const [scanning, setScanning] = useState(false);
  const [recentScans, setRecentScans] = useState<any[]>([]);

  const handleScan = (barcode: string) => {
    const med = medicines.find(m => m.barcode === barcode);
    if (med) {
      setScanned(med);
      setRecentScans(prev => [{ ...med, time: new Date().toLocaleTimeString() }, ...prev].slice(0, 5));
      showToast(`Found: ${med.name}`, 'success');
    } else {
      showToast(`No medicine found for barcode ${barcode}`, 'error');
      setScanned(null);
    }
    setInput('');
  };

  const simulateScan = () => {
    setScanning(true);
    setTimeout(() => {
      const random = medicines[Math.floor(Math.random() * medicines.length)];
      handleScan(random.barcode);
      setScanning(false);
    }, 1200);
  };

  const addToCart = () => {
    if (!scanned) return;
    if (scanned.quantity === 0) {
      showToast('This item is out of stock', 'error');
      return;
    }
    setCart(prev => {
      const existing = prev.find(i => i.medicine.id === scanned.id);
      if (existing) {
        return prev.map(i => i.medicine.id === scanned.id ? { ...i, qty: i.qty + 1 } : i);
      }
      return [...prev, { medicine: scanned, qty: 1 }];
    });
    showToast(`${scanned.name} added to cart`, 'success');
  };

  return (
    <div className="space-y-4 sm:space-y-6">
      <div>
        <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight">Barcode Scanner</h1>
        <p className="text-sm sm:text-base text-slate-500 mt-1">Scan or type a barcode to identify medicines instantly</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Scanner area */}
        <Card className="lg:col-span-2 border-0 shadow-sm overflow-hidden">
          <CardHeader>
            <CardTitle>Camera Scanner</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="relative bg-gradient-to-br from-slate-900 to-slate-800 rounded-2xl aspect-video flex items-center justify-center overflow-hidden">
              {/* Simulated scanner frame */}
              <div className="absolute inset-8 border-2 border-teal-400/60 rounded-2xl"></div>
              <div className="absolute inset-8">
                <div className="absolute top-0 left-0 w-6 h-6 border-t-4 border-l-4 border-teal-400 rounded-tl-lg"></div>
                <div className="absolute top-0 right-0 w-6 h-6 border-t-4 border-r-4 border-teal-400 rounded-tr-lg"></div>
                <div className="absolute bottom-0 left-0 w-6 h-6 border-b-4 border-l-4 border-teal-400 rounded-bl-lg"></div>
                <div className="absolute bottom-0 right-0 w-6 h-6 border-b-4 border-r-4 border-teal-400 rounded-br-lg"></div>
              </div>
              
              {scanning ? (
                <>
                  <div className="absolute left-8 right-8 h-0.5 bg-teal-400 shadow-[0_0_20px_#2dd4bf] animate-pulse" style={{top: '50%'}}></div>
                  <div className="text-white text-sm z-10">Scanning...</div>
                </>
              ) : (
                <div className="text-center z-10">
                  <ScanBarcode className="w-16 h-16 text-teal-400 mx-auto mb-3" />
                  <div className="text-white text-sm">Position barcode in the frame</div>
                  <div className="text-white/50 text-xs mt-1">Or use manual entry below</div>
                </div>
              )}
            </div>

            <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-3">
              <button 
                onClick={simulateScan}
                disabled={scanning}
                className="py-3 bg-gradient-to-r from-teal-500 to-sky-500 text-white rounded-2xl font-medium shadow-lg shadow-teal-500/30 flex items-center justify-center gap-2 disabled:opacity-60"
              >
                <ScanBarcode className="w-5 h-5" /> {scanning ? 'Scanning...' : 'Scan Now'}
              </button>
              <button 
                onClick={() => setCurrentScreen('billing')}
                className="py-3 bg-slate-100 rounded-2xl font-medium flex items-center justify-center gap-2"
              >
                <Plus className="w-5 h-5" /> Go to Billing
              </button>
            </div>

            {/* Manual entry */}
            <div className="mt-4">
              <label className="text-xs font-medium text-slate-600 uppercase tracking-wide">Manual Barcode Entry</label>
              <form onSubmit={(e) => { e.preventDefault(); handleScan(input); }} className="flex gap-2 mt-1.5">
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Enter barcode number..."
                  className="flex-1 px-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl text-sm outline-none focus:ring-2 focus:ring-teal-200"
                />
                <button type="submit" className="px-5 py-3 bg-slate-900 text-white rounded-2xl text-sm font-medium">Search</button>
              </form>
              <div className="flex gap-2 mt-3 flex-wrap">
                <div className="text-xs text-slate-500 mr-1">Try:</div>
                {medicines.slice(0, 4).map(m => (
                  <button 
                    key={m.id}
                    onClick={() => handleScan(m.barcode)}
                    className="text-xs px-3 py-1 bg-slate-100 hover:bg-slate-200 rounded-full font-mono"
                  >
                    {m.barcode}
                  </button>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Scanned result */}
        <div className="space-y-4">
          <Card className="border-0 shadow-sm">
            <CardHeader>
              <CardTitle className="text-base">Scanned Result</CardTitle>
            </CardHeader>
            <CardContent>
              {scanned ? (
                <div>
                  <div className="w-16 h-16 bg-gradient-to-br from-teal-100 to-sky-100 rounded-2xl flex items-center justify-center mb-3">
                    <Package className="w-8 h-8 text-teal-600" />
                  </div>
                  <div className="font-semibold text-lg">{scanned.name}</div>
                  <div className="text-sm text-slate-500">{scanned.genericName}</div>
                  <div className="mt-3 grid grid-cols-2 gap-2 text-xs">
                    <div className="bg-slate-50 p-2 rounded-lg"><div className="text-slate-500">Brand</div><div className="font-medium mt-0.5">{scanned.brand}</div></div>
                    <div className="bg-slate-50 p-2 rounded-lg"><div className="text-slate-500">Company</div><div className="font-medium mt-0.5">{scanned.company}</div></div>
                    <div className="bg-slate-50 p-2 rounded-lg"><div className="text-slate-500">Stock</div><div className={`font-medium mt-0.5 ${scanned.quantity === 0 ? 'text-rose-600' : 'text-emerald-600'}`}>{scanned.quantity} {scanned.unit}s</div></div>
                    <div className="bg-slate-50 p-2 rounded-lg"><div className="text-slate-500">Price</div><div className="font-medium mt-0.5">Rs. {scanned.sellingPrice}</div></div>
                  </div>
                  <button 
                    onClick={addToCart}
                    className="w-full mt-4 py-2.5 bg-gradient-to-r from-teal-500 to-sky-500 text-white rounded-xl font-medium text-sm flex items-center justify-center gap-2"
                  >
                    <Plus className="w-4 h-4" /> Add to Cart
                  </button>
                </div>
              ) : (
                <div className="text-center py-8 text-slate-400">
                  <ScanBarcode className="w-12 h-12 mx-auto mb-2 opacity-30" />
                  <div className="text-sm">Scan a barcode to see details</div>
                </div>
              )}
            </CardContent>
          </Card>

          <Card className="border-0 shadow-sm">
            <CardHeader>
              <CardTitle className="text-base">Recent Scans</CardTitle>
            </CardHeader>
            <CardContent>
              {recentScans.length > 0 ? (
                <div className="space-y-2">
                  {recentScans.map((s, i) => (
                    <div key={i} className="flex items-center gap-2 p-2 bg-slate-50 rounded-xl text-sm">
                      <Check className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                      <div className="flex-1 min-w-0">
                        <div className="truncate font-medium">{s.name}</div>
                        <div className="text-xs text-slate-500">{s.time}</div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-4 text-slate-400 text-sm">No scans yet</div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
