'use client';

import { useState, useRef, useEffect } from 'react';
import { AppState } from '../AppShell';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/Card';
import { Mic, MicOff, Send, Volume2, Sparkles, User, Bot, Package, TrendingUp } from 'lucide-react';

type Msg = { role: 'user' | 'ai'; text: string; cards?: any[] };

export default function AIAssistant({ state }: { state: AppState }) {
  const { medicines, sales, setMedicines, stats, showToast } = state;
  const [messages, setMessages] = useState<Msg[]>([
    { role: 'ai', text: "Hello! I'm your AI Pharmacy Assistant. Ask me about stock, sales, expiry dates, or give me commands like 'Reduce stock of Paracetamol by 5'." }
  ]);
  const [input, setInput] = useState('');
  const [listening, setListening] = useState(false);
  const [speaking, setSpeaking] = useState(false);
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const suggestions = [
    "Is Paracetamol available?",
    "Which medicines expire this month?",
    "Show today's sales",
    "What's out of stock?",
    "Reduce Paracetamol by 5",
    "Show monthly profit"
  ];

  const processCommand = (text: string) => {
    const q = text.toLowerCase();
    let reply = '';
    let cards: any[] = [];

    // Stock queries
    if (q.includes('available') || q.includes('stock of') || q.includes('how many')) {
      const medName = extractMedName(text);
      if (medName) {
        const med = medicines.find(m => m.name.toLowerCase().includes(medName));
        if (med) {
          reply = `Yes, **${med.name}** is available. We have **${med.quantity} ${med.unit}s** in stock at rack **${med.rackLocation}**. Selling price is Rs. ${med.sellingPrice}.`;
          cards = [med];
        } else {
          reply = `I couldn't find "${medName}" in our inventory. Try searching by a different name.`;
        }
      } else {
        reply = `We currently have **${medicines.length} medicines** in inventory, worth Rs. ${stats.totalInventoryValue.toLocaleString()}.`;
      }
    }
    // Expiry queries
    else if (q.includes('expir')) {
      const today = new Date();
      const in30 = new Date(today.getTime() + 30 * 86400000);
      const expiring = medicines.filter(m => { const e = new Date(m.expiryDate); return e > today && e < in30; });
      if (expiring.length > 0) {
        reply = `**${expiring.length} medicines** expire within 30 days:`;
        cards = expiring;
      } else {
        reply = `Good news — no medicines are expiring in the next 30 days.`;
      }
    }
    // Out of stock
    else if (q.includes('out of stock') || q.includes('no stock')) {
      const out = medicines.filter(m => m.quantity === 0);
      if (out.length > 0) {
        reply = `**${out.length} medicine${out.length > 1 ? 's are' : ' is'}** currently out of stock:`;
        cards = out;
      } else {
        reply = `All medicines are in stock. Great job managing inventory!`;
      }
    }
    // Low stock
    else if (q.includes('low stock') || q.includes('reorder')) {
      const low = medicines.filter(m => m.quantity > 0 && m.quantity < 15);
      reply = `**${low.length} medicines** need reordering:`;
      cards = low;
    }
    // Today's sales
    else if (q.includes("today") && (q.includes('sales') || q.includes('sold'))) {
      const todaySales = sales.filter(s => s.date === 'Today');
      const total = todaySales.reduce((s, x) => s + x.total, 0);
      reply = `Today you've made **${todaySales.length} sales** totaling **Rs. ${total.toLocaleString()}**.`;
    }
    // Monthly profit
    else if (q.includes('profit') && (q.includes('month') || q.includes('monthly'))) {
      reply = `Monthly profit is approximately **Rs. ${stats.totalProfit.toLocaleString()}**, with total sales of Rs. ${stats.monthlySales.toLocaleString()}.`;
    }
    // Reduce / increase stock commands
    else if (q.includes('reduce') || q.includes('increase') || q.includes('add stock') || q.includes('remove stock')) {
      const medName = extractMedName(text);
      const numMatch = text.match(/(\d+)/);
      if (medName && numMatch) {
        const qty = parseInt(numMatch[1]);
        const med = medicines.find(m => m.name.toLowerCase().includes(medName));
        if (med) {
          const delta = q.includes('reduce') || q.includes('remove') ? -qty : qty;
          const newQty = Math.max(0, med.quantity + delta);
          setMedicines(prev => prev.map(m => m.id === med.id ? { ...m, quantity: newQty } : m));
          reply = `Updated **${med.name}** stock from ${med.quantity} to **${newQty} ${med.unit}s**. ${delta > 0 ? 'Added' : 'Removed'} ${Math.abs(delta)} units.`;
          showToast(`Stock updated for ${med.name}`, 'success');
        } else {
          reply = `I couldn't find "${medName}" in the inventory.`;
        }
      } else {
        reply = `Please specify the medicine name and quantity. Example: "Reduce Paracetamol by 5"`;
      }
    }
    // Generic fallback
    else if (q.includes('hello') || q.includes('hi ') || q === 'hi') {
      reply = `Hi there! How can I help you with your pharmacy today?`;
    }
    else if (q.includes('help')) {
      reply = `I can help with:\n• Stock availability ("Is Paracetamol available?")\n• Expiry alerts ("Which medicines expire this month?")\n• Sales reports ("Show today's sales")\n• Inventory commands ("Reduce Paracetamol by 5")\n• Out of stock / low stock items`;
    }
    else {
      // Try to find a matching medicine
      const med = medicines.find(m => q.includes(m.name.toLowerCase()) || q.includes(m.genericName.toLowerCase()));
      if (med) {
        reply = `Here's info on **${med.name}**:`;
        cards = [med];
      } else {
        reply = `I understand pharmacy-related queries. Try asking about stock levels, expiry dates, today's sales, or ask me to update inventory. You can also say "help" to see what I can do.`;
      }
    }

    return { reply, cards };
  };

  const handleSend = () => {
    if (!input.trim()) return;
    const userMsg: Msg = { role: 'user', text: input };
    setMessages(prev => [...prev, userMsg]);
    const { reply, cards } = processCommand(input);
    setInput('');
    
    setTimeout(() => {
      setMessages(prev => [...prev, { role: 'ai', text: reply, cards }]);
    }, 500);
  };

  const toggleVoice = () => {
    if (listening) {
      setListening(false);
      return;
    }
    
    // Try to use browser speech recognition
    const SR = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (!SR) {
      setListening(true);
      showToast('Using demo voice mode', 'info');
      setTimeout(() => {
        setListening(false);
        const demo = "Is Paracetamol available?";
        setInput(demo);
        const userMsg: Msg = { role: 'user', text: demo };
        setMessages(prev => [...prev, userMsg]);
        const { reply, cards } = processCommand(demo);
        setTimeout(() => setMessages(prev => [...prev, { role: 'ai', text: reply, cards }]), 500);
      }, 2000);
      return;
    }
    
    const recognition = new SR();
    recognition.lang = 'en-US';
    recognition.continuous = false;
    recognition.interimResults = false;
    
    recognition.onresult = (event: any) => {
      const text = event.results[0][0].transcript;
      setListening(false);
      setInput(text);
      const userMsg: Msg = { role: 'user', text };
      setMessages(prev => [...prev, userMsg]);
      const { reply, cards } = processCommand(text);
      setTimeout(() => {
        setMessages(prev => [...prev, { role: 'ai', text: reply, cards }]);
        // Speak the reply
        try {
          const utter = new SpeechSynthesisUtterance(reply.replace(/\*\*/g, ''));
          utter.rate = 1;
          setSpeaking(true);
          utter.onend = () => setSpeaking(false);
          speechSynthesis.speak(utter);
        } catch {}
      }, 500);
    };
    
    recognition.onerror = () => { setListening(false); showToast('Could not access microphone', 'error'); };
    recognition.onend = () => setListening(false);
    
    setListening(true);
    try { recognition.start(); } catch {}
  };

  const speakMessage = (text: string) => {
    try {
      const clean = text.replace(/\*\*/g, '').replace(/\*/g, '');
      const utter = new SpeechSynthesisUtterance(clean);
      speechSynthesis.cancel();
      speechSynthesis.speak(utter);
      showToast('Speaking...', 'info');
    } catch {
      showToast('Speech not supported', 'error');
    }
  };

  return (
    <div className="space-y-4 sm:space-y-6">
      <div>
        <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight flex items-center gap-3">
          AI Voice Assistant
          <span className="text-xs font-medium bg-gradient-to-r from-violet-600 to-fuchsia-600 text-white px-2.5 py-1 rounded-full flex items-center gap-1">
            <Sparkles className="w-3 h-3" /> Powered by AI
          </span>
        </h1>
        <p className="text-sm sm:text-base text-slate-500 mt-1">Ask anything about your pharmacy using voice or text</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <Card className="border-0 shadow-sm h-[600px] flex flex-col">
            <div className="p-4 border-b flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-gradient-to-br from-violet-500 to-fuchsia-500 rounded-2xl flex items-center justify-center text-white">
                  <Bot className="w-5 h-5" />
                </div>
                <div>
                  <div className="font-semibold">PharmaBot</div>
                  <div className="text-xs text-emerald-600 flex items-center gap-1">
                    <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse"></span> Online
                  </div>
                </div>
              </div>
              <button onClick={() => setMessages([{ role: 'ai', text: "Conversation cleared. How can I help?" }])} className="text-xs text-slate-500 hover:text-rose-600">
                Clear chat
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-4 space-y-4">
              {messages.map((msg, idx) => (
                <div key={idx} className={`flex gap-3 ${msg.role === 'user' ? 'justify-end' : ''}`}>
                  {msg.role === 'ai' && (
                    <div className="w-8 h-8 bg-gradient-to-br from-violet-500 to-fuchsia-500 rounded-xl flex items-center justify-center text-white flex-shrink-0">
                      <Bot className="w-4 h-4" />
                    </div>
                  )}
                  <div className={`max-w-[80%] ${msg.role === 'user' ? 'order-first' : ''}`}>
                    <div className={`px-4 py-3 rounded-2xl text-sm ${
                      msg.role === 'user' 
                        ? 'bg-gradient-to-r from-teal-500 to-sky-500 text-white' 
                        : 'bg-slate-100 text-slate-800'
                    }`}>
                      {msg.text.split('\n').map((line, i) => (
                        <div key={i} dangerouslySetInnerHTML={{ 
                          __html: line.replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>') 
                        }} />
                      ))}
                    </div>
                    {msg.cards && msg.cards.length > 0 && (
                      <div className="mt-2 space-y-2">
                        {msg.cards.slice(0, 5).map((m: any, i: number) => (
                          <div key={i} className="bg-white border border-slate-200 rounded-xl p-3 flex items-center gap-3 shadow-sm">
                            <div className="w-10 h-10 bg-gradient-to-br from-teal-100 to-sky-100 rounded-xl flex items-center justify-center">
                              <Package className="w-5 h-5 text-teal-600" />
                            </div>
                            <div className="flex-1 min-w-0">
                              <div className="font-medium text-sm truncate">{m.name}</div>
                              <div className="text-xs text-slate-500">{m.company} • {m.rackLocation}</div>
                            </div>
                            <div className="text-right">
                              <div className={`text-sm font-semibold ${m.quantity === 0 ? 'text-rose-600' : m.quantity < 15 ? 'text-orange-600' : 'text-emerald-600'}`}>
                                {m.quantity} {m.unit}s
                              </div>
                              <div className="text-xs text-slate-500">Rs. {m.sellingPrice}</div>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                    {msg.role === 'ai' && (
                      <button onClick={() => speakMessage(msg.text)} className="mt-1.5 text-xs text-slate-500 hover:text-teal-600 flex items-center gap-1">
                        <Volume2 className="w-3 h-3" /> Read aloud
                      </button>
                    )}
                  </div>
                  {msg.role === 'user' && (
                    <div className="w-8 h-8 bg-slate-300 rounded-xl flex items-center justify-center text-slate-700 flex-shrink-0">
                      <User className="w-4 h-4" />
                    </div>
                  )}
                </div>
              ))}
              <div ref={endRef} />
            </div>

            <div className="p-4 border-t">
              <div className="flex gap-2">
                <button 
                  onClick={toggleVoice}
                  className={`w-12 h-12 rounded-2xl flex items-center justify-center flex-shrink-0 transition-all ${
                    listening 
                      ? 'bg-rose-500 text-white shadow-lg shadow-rose-500/50 animate-pulse' 
                      : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                  }`}
                >
                  {listening ? <MicOff className="w-5 h-5" /> : <Mic className="w-5 h-5" />}
                </button>
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) => { if (e.key === 'Enter') handleSend(); }}
                  placeholder={listening ? "Listening..." : "Ask about stock, sales, or give a command..."}
                  className="flex-1 px-4 py-3 bg-slate-100 rounded-2xl text-sm outline-none focus:ring-2 focus:ring-teal-200"
                />
                <button 
                  onClick={handleSend}
                  className="w-12 h-12 bg-gradient-to-r from-teal-500 to-sky-500 text-white rounded-2xl flex items-center justify-center shadow-lg shadow-teal-500/30 hover:shadow-xl"
                >
                  <Send className="w-5 h-5" />
                </button>
              </div>
              <div className="mt-3 flex gap-2 flex-wrap">
                {suggestions.map((s, i) => (
                  <button key={i} onClick={() => { setInput(s); }} className="text-xs px-3 py-1.5 bg-slate-100 hover:bg-slate-200 rounded-full">
                    {s}
                  </button>
                ))}
              </div>
            </div>
          </Card>
        </div>

        <div className="space-y-4">
          <Card className="border-0 shadow-sm bg-gradient-to-br from-violet-500 to-fuchsia-500 text-white">
            <CardContent className="pt-6">
              <Mic className="w-10 h-10 mb-3" />
              <h3 className="font-semibold text-lg">Voice Control</h3>
              <p className="text-sm opacity-90 mt-1">
                Click the mic button and ask questions in natural language. Works in English.
              </p>
              <div className="mt-4 pt-4 border-t border-white/20 text-sm space-y-2">
                <div className="flex items-center gap-2">
                  {listening ? <span className="w-2 h-2 bg-white rounded-full animate-pulse"></span> : <span className="w-2 h-2 bg-white/40 rounded-full"></span>}
                  <span>{listening ? 'Listening...' : 'Ready'}</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 bg-white/40 rounded-full"></span>
                  <span>Voice output ready</span>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-0 shadow-sm">
            <CardHeader>
              <CardTitle className="text-base">Example Commands</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              {[
                { icon: Package, text: '"Is Paracetamol available?"' },
                { icon: Package, text: '"Reduce Amoxicillin by 10"' },
                { icon: TrendingUp, text: '"Show today\'s sales"' },
                { icon: TrendingUp, text: '"What\'s the monthly profit?"' },
                { icon: Package, text: '"Which medicines are out of stock?"' },
              ].map((ex, i) => {
                const Icon = ex.icon;
                return (
                  <button 
                    key={i} 
                    onClick={() => setInput(ex.text.replace(/"/g, ''))}
                    className="w-full text-left p-3 bg-slate-50 hover:bg-teal-50 rounded-xl flex items-center gap-3 text-sm"
                  >
                    <Icon className="w-4 h-4 text-slate-400 flex-shrink-0" />
                    <span className="text-slate-700">{ex.text}</span>
                  </button>
                );
              })}
            </CardContent>
          </Card>

          <Card className="border-0 shadow-sm">
            <CardHeader>
              <CardTitle className="text-base">Quick Stats</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3 text-sm">
              <div className="flex justify-between"><span className="text-slate-500">Total Medicines</span><span className="font-semibold">{medicines.length}</span></div>
              <div className="flex justify-between"><span className="text-slate-500">Today's Sales</span><span className="font-semibold">Rs. {stats.todaysSales}</span></div>
              <div className="flex justify-between"><span className="text-slate-500">Low Stock</span><span className="font-semibold text-orange-600">{stats.lowStockCount}</span></div>
              <div className="flex justify-between"><span className="text-slate-500">Expiring Soon</span><span className="font-semibold text-amber-600">{stats.expiringSoon}</span></div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}

function extractMedName(text: string): string | null {
  const lower = text.toLowerCase();
  const patterns = [
    /(?:of|stock|medicine|med|paracetamol|amoxicillin|azithromycin)\s+([A-Za-z\s]+?)(?:\s+by|\s+is|\s+are|\?|\.|$)/,
  ];
  
  // Look for known medicine names
  const knownMeds = ['paracetamol', 'amoxicillin', 'azithromycin', 'cetirizine', 'omeprazole', 'vitamin d3', 'metformin', 'ibuprofen', 'atorvastatin'];
  for (const med of knownMeds) {
    if (lower.includes(med)) return med;
  }
  
  // Try regex patterns
  for (const p of patterns) {
    const match = text.match(p);
    if (match && match[1] && match[1].trim().length > 2) return match[1].trim();
  }
  
  return null;
}
