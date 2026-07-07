'use client';

import { useState } from 'react';
import { AppState } from '../AppShell';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/Card';
import { 
  Settings as SettingsIcon, User, Bell, Shield, Palette, Database, 
  Globe, Download, Upload, Moon, Sun, Check, Lock, Mail 
} from 'lucide-react';

export default function Settings({ state }: { state: AppState }) {
  const { showToast } = state;
  const [darkMode, setDarkMode] = useState(false);
  const [notifications, setNotifications] = useState({
    lowStock: true,
    expiry: true,
    sales: true,
    purchases: false,
    email: true
  });
  const [activeTab, setActiveTab] = useState<'profile'|'notifications'|'security'|'appearance'|'data'>('profile');

  const tabs = [
    { key: 'profile', label: 'Profile', icon: User },
    { key: 'notifications', label: 'Notifications', icon: Bell },
    { key: 'security', label: 'Security', icon: Shield },
    { key: 'appearance', label: 'Appearance', icon: Palette },
    { key: 'data', label: 'Data & Backup', icon: Database },
  ];

  return (
    <div className="space-y-4 sm:space-y-6">
      <div>
        <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight">Settings</h1>
        <p className="text-sm sm:text-base text-slate-500 mt-1">Manage your account and application preferences</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        <div className="lg:col-span-1">
          <Card className="border-0 shadow-sm">
            <CardContent className="pt-6 space-y-1">
              {tabs.map(t => {
                const Icon = t.icon;
                return (
                  <button
                    key={t.key}
                    onClick={() => setActiveTab(t.key as any)}
                    className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition ${
                      activeTab === t.key ? 'bg-teal-50 text-teal-700' : 'text-slate-600 hover:bg-slate-50'
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                    {t.label}
                  </button>
                );
              })}
            </CardContent>
          </Card>
        </div>

        <div className="lg:col-span-3">
          {activeTab === 'profile' && (
            <Card className="border-0 shadow-sm">
              <CardHeader>
                <CardTitle>Profile Settings</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4 sm:space-y-6">
                <div className="flex items-center gap-4">
                  <div className="w-20 h-20 bg-gradient-to-br from-violet-500 to-fuchsia-500 rounded-3xl flex items-center justify-center text-white text-2xl font-semibold">
                    MA
                  </div>
                  <div>
                    <div className="font-semibold text-lg">Mian Abdullah</div>
                    <div className="text-sm text-slate-500">Pharmacist • Admin</div>
                    <button className="mt-2 text-xs text-teal-600 hover:underline">Change photo</button>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs font-medium text-slate-600 uppercase tracking-wide">Full Name</label>
                    <input defaultValue="Mian Abdullah" className="mt-1.5 w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm outline-none focus:ring-2 focus:ring-teal-200" />
                  </div>
                  <div>
                    <label className="text-xs font-medium text-slate-600 uppercase tracking-wide">Email</label>
                    <input defaultValue="admin@pharmaflow.com" type="email" className="mt-1.5 w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm outline-none focus:ring-2 focus:ring-teal-200" />
                  </div>
                  <div>
                    <label className="text-xs font-medium text-slate-600 uppercase tracking-wide">Phone</label>
                    <input defaultValue="+91 98765 43210" className="mt-1.5 w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm outline-none focus:ring-2 focus:ring-teal-200" />
                  </div>
                  <div>
                    <label className="text-xs font-medium text-slate-600 uppercase tracking-wide">Role</label>
                    <select className="mt-1.5 w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm outline-none">
                      <option>Admin</option>
                      <option>Pharmacist</option>
                      <option>Staff</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="text-xs font-medium text-slate-600 uppercase tracking-wide">Pharmacy Name</label>
                  <input defaultValue="Rivera Pharmacy" className="mt-1.5 w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm outline-none focus:ring-2 focus:ring-teal-200" />
                </div>

                <div>
                  <label className="text-xs font-medium text-slate-600 uppercase tracking-wide">Address</label>
                  <textarea rows={2} defaultValue="123 Health Street, Medical District, Mumbai 400001" className="mt-1.5 w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm outline-none focus:ring-2 focus:ring-teal-200" />
                </div>

                <div className="flex justify-end gap-2 pt-4 border-t">
                  <button className="px-5 py-2.5 bg-slate-100 rounded-2xl text-sm font-medium">Cancel</button>
                  <button onClick={() => showToast('Profile saved', 'success')} className="px-5 py-2.5 bg-gradient-to-r from-teal-500 to-sky-500 text-white rounded-2xl text-sm font-medium shadow-lg shadow-teal-500/30">
                    Save Changes
                  </button>
                </div>
              </CardContent>
            </Card>
          )}

          {activeTab === 'notifications' && (
            <Card className="border-0 shadow-sm">
              <CardHeader>
                <CardTitle>Notification Preferences</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {[
                  { key: 'lowStock', label: 'Low Stock Alerts', desc: 'Get notified when stock falls below threshold' },
                  { key: 'expiry', label: 'Expiry Warnings', desc: 'Alerts for medicines expiring within 30 days' },
                  { key: 'sales', label: 'Sales Notifications', desc: 'Notification after every successful sale' },
                  { key: 'purchases', label: 'Purchase Updates', desc: 'Updates when purchases are recorded' },
                  { key: 'email', label: 'Email Notifications', desc: 'Receive important alerts via email' },
                ].map(n => (
                  <div key={n.key} className="flex items-center justify-between p-4 bg-slate-50 rounded-2xl">
                    <div className="flex items-start gap-3">
                      <Bell className="w-5 h-5 text-slate-400 mt-0.5" />
                      <div>
                        <div className="font-medium text-sm">{n.label}</div>
                        <div className="text-xs text-slate-500 mt-0.5">{n.desc}</div>
                      </div>
                    </div>
                    <button
                      onClick={() => setNotifications(prev => ({ ...prev, [n.key]: !prev[n.key as keyof typeof prev] }))}
                      className={`relative w-12 h-6 rounded-full transition ${notifications[n.key as keyof typeof notifications] ? 'bg-teal-500' : 'bg-slate-300'}`}
                    >
                      <div className={`absolute top-0.5 w-5 h-5 bg-white rounded-full shadow transition-transform ${notifications[n.key as keyof typeof notifications] ? 'translate-x-6' : 'translate-x-0.5'}`} />
                    </button>
                  </div>
                ))}
              </CardContent>
            </Card>
          )}

          {activeTab === 'security' && (
            <Card className="border-0 shadow-sm">
              <CardHeader>
                <CardTitle>Security Settings</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <label className="text-xs font-medium text-slate-600 uppercase tracking-wide">Current Password</label>
                  <div className="relative mt-1.5">
                    <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                    <input type="password" placeholder="••••••••" className="w-full pl-11 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm outline-none" />
                  </div>
                </div>
                <div>
                  <label className="text-xs font-medium text-slate-600 uppercase tracking-wide">New Password</label>
                  <div className="relative mt-1.5">
                    <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                    <input type="password" placeholder="••••••••" className="w-full pl-11 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm outline-none" />
                  </div>
                </div>
                <div>
                  <label className="text-xs font-medium text-slate-600 uppercase tracking-wide">Confirm New Password</label>
                  <div className="relative mt-1.5">
                    <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                    <input type="password" placeholder="••••••••" className="w-full pl-11 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm outline-none" />
                  </div>
                </div>

                <div className="flex justify-end gap-2 pt-4 border-t">
                  <button onClick={() => showToast('Password updated', 'success')} className="px-5 py-2.5 bg-gradient-to-r from-teal-500 to-sky-500 text-white rounded-2xl text-sm font-medium">
                    Update Password
                  </button>
                </div>

                <div className="pt-6 border-t">
                  <h3 className="font-semibold mb-3">Two-Factor Authentication</h3>
                  <div className="p-4 bg-emerald-50 border border-emerald-200 rounded-2xl flex items-center gap-3">
                    <Check className="w-5 h-5 text-emerald-600" />
                    <div className="flex-1">
                      <div className="font-medium text-sm text-emerald-700">2FA is enabled</div>
                      <div className="text-xs text-emerald-600">Using authenticator app</div>
                    </div>
                    <button className="text-xs text-emerald-700 hover:underline">Manage</button>
                  </div>
                </div>

                <div className="pt-6 border-t">
                  <h3 className="font-semibold mb-3">Active Sessions</h3>
                  <div className="space-y-2">
                    <div className="p-3 bg-slate-50 rounded-xl flex items-center gap-3">
                      <div className="w-8 h-8 bg-slate-200 rounded-lg flex items-center justify-center">💻</div>
                      <div className="flex-1">
                        <div className="text-sm font-medium">Chrome on Windows</div>
                        <div className="text-xs text-slate-500">Mumbai, India • Active now</div>
                      </div>
                      <div className="text-xs text-emerald-600">Current</div>
                    </div>
                    <div className="p-3 bg-slate-50 rounded-xl flex items-center gap-3">
                      <div className="w-8 h-8 bg-slate-200 rounded-lg flex items-center justify-center">📱</div>
                      <div className="flex-1">
                        <div className="text-sm font-medium">iPhone 15</div>
                        <div className="text-xs text-slate-500">Mumbai, India • 2 hours ago</div>
                      </div>
                      <button className="text-xs text-rose-600 hover:underline">Revoke</button>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}

          {activeTab === 'appearance' && (
            <Card className="border-0 shadow-sm">
              <CardHeader>
                <CardTitle>Appearance</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4 sm:space-y-6">
                <div>
                  <label className="text-xs font-medium text-slate-600 uppercase tracking-wide">Theme</label>
                  <div className="grid grid-cols-3 gap-3 mt-2">
                    <button onClick={() => { setDarkMode(false); showToast('Light mode applied', 'info'); }} className={`p-4 rounded-2xl border-2 transition ${!darkMode ? 'border-teal-500 bg-teal-50' : 'border-slate-200'}`}>
                      <Sun className="w-6 h-6 mx-auto mb-2 text-amber-500" />
                      <div className="text-sm font-medium">Light</div>
                    </button>
                    <button onClick={() => { setDarkMode(true); showToast('Dark mode applied', 'info'); }} className={`p-4 rounded-2xl border-2 transition ${darkMode ? 'border-teal-500 bg-teal-50' : 'border-slate-200'}`}>
                      <Moon className="w-6 h-6 mx-auto mb-2 text-slate-700" />
                      <div className="text-sm font-medium">Dark</div>
                    </button>
                    <button className="p-4 rounded-2xl border-2 border-slate-200">
                      <Palette className="w-6 h-6 mx-auto mb-2 text-violet-500" />
                      <div className="text-sm font-medium">Auto</div>
                    </button>
                  </div>
                </div>

                <div>
                  <label className="text-xs font-medium text-slate-600 uppercase tracking-wide">Accent Color</label>
                  <div className="flex gap-3 mt-2">
                    {['bg-teal-500', 'bg-sky-500', 'bg-violet-500', 'bg-rose-500', 'bg-emerald-500', 'bg-amber-500'].map((c, i) => (
                      <button key={i} className={`w-10 h-10 rounded-2xl ${c} ${i === 0 ? 'ring-2 ring-offset-2 ring-teal-500' : ''}`} />
                    ))}
                  </div>
                </div>

                <div>
                  <label className="text-xs font-medium text-slate-600 uppercase tracking-wide">Language</label>
                  <div className="relative mt-1.5">
                    <Globe className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                    <select className="w-full pl-11 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm outline-none appearance-none">
                      <option>English (US)</option>
                      <option>Hindi</option>
                      <option>Spanish</option>
                      <option>French</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="text-xs font-medium text-slate-600 uppercase tracking-wide">Timezone</label>
                  <select className="mt-1.5 w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm outline-none">
                    <option>Asia/Kolkata (GMT+5:30)</option>
                    <option>America/New_York (GMT-5)</option>
                    <option>Europe/London (GMT+0)</option>
                  </select>
                </div>
              </CardContent>
            </Card>
          )}

          {activeTab === 'data' && (
            <Card className="border-0 shadow-sm">
              <CardHeader>
                <CardTitle>Data & Backup</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="p-4 bg-gradient-to-br from-teal-50 to-sky-50 border border-teal-200 rounded-2xl">
                  <div className="flex items-center gap-3 mb-2">
                    <Database className="w-5 h-5 text-teal-600" />
                    <div className="font-semibold">Last Backup</div>
                  </div>
                  <div className="text-sm text-slate-600">Today at 03:00 AM • 2.4 MB</div>
                  <div className="text-xs text-emerald-600 mt-1 flex items-center gap-1">
                    <Check className="w-3 h-3" /> All systems operational
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  <button 
                    onClick={() => showToast('Backup created successfully', 'success')}
                    className="p-4 bg-white border border-slate-200 rounded-2xl text-left hover:border-teal-300 hover:shadow-md transition"
                  >
                    <Download className="w-6 h-6 text-teal-600 mb-2" />
                    <div className="font-semibold text-sm">Create Backup</div>
                    <div className="text-xs text-slate-500 mt-1">Download all pharmacy data</div>
                  </button>
                  <button className="p-4 bg-white border border-slate-200 rounded-2xl text-left hover:border-teal-300 hover:shadow-md transition">
                    <Upload className="w-6 h-6 text-sky-600 mb-2" />
                    <div className="font-semibold text-sm">Restore Backup</div>
                    <div className="text-xs text-slate-500 mt-1">Restore from previous backup</div>
                  </button>
                </div>

                <div className="pt-4 border-t space-y-3">
                  <h3 className="font-semibold text-sm">Export Data</h3>
                  <div className="grid grid-cols-2 gap-3">
                    <button onClick={() => showToast('Medicines exported', 'success')} className="p-3 bg-slate-50 hover:bg-slate-100 rounded-xl text-sm text-left">
                      <div className="font-medium">Medicines</div>
                      <div className="text-xs text-slate-500">CSV / PDF</div>
                    </button>
                    <button onClick={() => showToast('Sales exported', 'success')} className="p-3 bg-slate-50 hover:bg-slate-100 rounded-xl text-sm text-left">
                      <div className="font-medium">Sales Records</div>
                      <div className="text-xs text-slate-500">CSV / PDF</div>
                    </button>
                    <button onClick={() => showToast('Customers exported', 'success')} className="p-3 bg-slate-50 hover:bg-slate-100 rounded-xl text-sm text-left">
                      <div className="font-medium">Customers</div>
                      <div className="text-xs text-slate-500">CSV / PDF</div>
                    </button>
                    <button onClick={() => showToast('Full report generated', 'success')} className="p-3 bg-slate-50 hover:bg-slate-100 rounded-xl text-sm text-left">
                      <div className="font-medium">Full Report</div>
                      <div className="text-xs text-slate-500">PDF</div>
                    </button>
                  </div>
                </div>

                <div className="pt-6 border-t">
                  <h3 className="font-semibold text-rose-600 mb-3">Danger Zone</h3>
                  <div className="p-4 bg-rose-50 border border-rose-200 rounded-2xl">
                    <div className="font-semibold text-sm text-rose-700">Delete Pharmacy Account</div>
                    <div className="text-xs text-rose-600 mt-1">This will permanently delete all data. Cannot be undone.</div>
                    <button onClick={() => showToast('Action requires confirmation email', 'error')} className="mt-3 px-4 py-2 bg-rose-600 text-white rounded-xl text-sm font-medium">
                      Delete Account
                    </button>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}
