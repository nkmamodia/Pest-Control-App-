'use client';
import { useState } from 'react';

export default function Home() {
  const [service, setService] = useState('Cockroach');
  const [sqft, setSqft] = useState('');
  const [total, setTotal] = useState(0);

  const calculatePrice = () => {
    let rate = 2; // Default rate per sq. ft.
    if (service === 'Termite') rate = 4;
    if (service === 'Bedbugs') rate = 3;
    
    const price = sqft ? parseInt(sqft) * rate : 0;
    setTotal(price);
  };

  return (
    <main className="min-h-screen bg-slate-900 text-white flex flex-col items-center justify-center p-4">
      <div className="bg-slate-800 p-6 rounded-2xl shadow-xl w-full max-w-md border border-slate-700">
        <h1 className="text-2xl font-bold text-center mb-2 text-emerald-400">Pest Control Pro</h1>
        <p className="text-sm text-slate-400 text-center mb-6">Instant Estimate & Operations Portal</p>
        
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-1">Select Pest Service</label>
            <select 
              value={service} 
              onChange={(e) => setService(e.target.value)}
              className="w-full bg-slate-700 border border-slate-600 rounded-lg p-2.5 text-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
            >
              <option value="Cockroach">General Pest / Cockroach Treatment (₹2/sqft)</option>
              <option value="Termite">Termite Control Management (₹4/sqft)</option>
              <option value="Bedbugs">Bedbugs Specialist Service (₹3/sqft)</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">Area Size (Square Feet)</label>
            <input 
              type="number" 
              placeholder="e.g. 1200" 
              value={sqft}
              onChange={(e) => setSqft(e.target.value)}
              className="w-full bg-slate-700 border border-slate-600 rounded-lg p-2.5 text-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
            />
          </div>

          <button 
            onClick={calculatePrice}
            className="w-full bg-emerald-500 hover:bg-emerald-600 text-slate-900 font-bold py-3 px-4 rounded-lg transition duration-200 mt-2"
          >
            Calculate Lump-sum Estimate
          </button>

          {total > 0 && (
            <div className="mt-6 bg-slate-700/50 p-4 rounded-lg border border-emerald-500/20 text-center animate-fade-in">
              <p className="text-xs text-slate-400 uppercase tracking-wider">Estimated Price</p>
              <p className="text-3xl font-black text-emerald-400 mt-1">₹{total.toLocaleString('en-IN')}</p>
              <p className="text-[10px] text-slate-400 mt-2">*Final quote depends on site-inspection parameters.</p>
            </div>
          )}
        </div>
      </div>
    </main>
  );
}
