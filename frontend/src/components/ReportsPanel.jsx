import { useState } from 'react';
import * as Icons from 'lucide-react';

const Icon = ({ name, ...props }) => {
  const LucideIcon = Icons?.[name] || Icons.HelpCircle;
  return <LucideIcon {...props} />;
};

export default function ReportsPanel({ reports, onResolve }) {
  const [tab, setTab] = useState('open');
  const filtered = reports.filter(r => r.status === tab);

  return (
    <div className="bg-white/60 backdrop-blur-lg rounded-2xl border border-slate-200 shadow-soft overflow-hidden">
      <div className="p-4 border-b border-slate-200 flex items-center justify-between">
        <div className="flex gap-2">
          {['open', 'resolved'].map(t => (
            <button
              key={t}
              onClick={() => setTab(t)}
              className={`px-3 py-1 rounded-full text-sm font-medium transition-colors ${tab === t ? 'bg-indigo-600 text-white' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'}`}
            >
              {t.charAt(0).toUpperCase() + t.slice(1)}
            </button>
          ))}
        </div>
        <span className="text-sm text-slate-600">{filtered.length} reports</span>
      </div>
      <div className="divide-y divide-slate-200 max-h-[400px] overflow-y-auto">
        {filtered.map(r => (
          <div key={r.id} className="p-4">
            <div className="flex items-start justify-between">
              <div>
                <div className="font-semibold text-slate-900">{r.reason}</div>
                <div className="text-sm text-slate-600 mt-1">Reported by {r.reporter} • {r.date}</div>
                <div className="text-sm text-slate-700 mt-2">{r.details}</div>
              </div>
              {tab === 'open' && (
                <button onClick={() => onResolve(r.id)} className="ml-4 px-3 py-1 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-medium transition-colors">Resolve</button>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}