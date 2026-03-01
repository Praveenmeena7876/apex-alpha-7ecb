import { useState } from 'react';
import * as Icons from 'lucide-react';

const Icon = ({ name, ...props }) => {
  const LucideIcon = Icons?.[name] || Icons.HelpCircle;
  return <LucideIcon {...props} />;
};

export default function ContentQueue({ items, onModerate }) {
  const [filter, setFilter] = useState('pending');
  const filtered = items.filter(i => i.status === filter);

  return (
    <div className="bg-white/60 backdrop-blur-lg rounded-2xl border border-slate-200 shadow-soft overflow-hidden">
      <div className="p-4 border-b border-slate-200 flex items-center justify-between">
        <div className="flex gap-2">
          {['pending', 'approved', 'rejected'].map(f => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-3 py-1 rounded-full text-sm font-medium transition-colors ${filter === f ? 'bg-indigo-600 text-white' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'}`}
            >
              {f.charAt(0).toUpperCase() + f.slice(1)}
            </button>
          ))}
        </div>
        <span className="text-sm text-slate-600">{filtered.length} items</span>
      </div>
      <div className="divide-y divide-slate-200 max-h-[400px] overflow-y-auto">
        {filtered.map(item => (
          <div key={item.id} className="p-4 flex gap-4">
            <img
              src={`https://images.unsplash.com/photo-${item.thumbnail}?w=120&h=90&fit=crop&auto=format`}
              alt="Thumbnail"
              className="w-30 h-20 rounded-lg object-cover"
              onError={e => { e.target.onerror = null; e.target.src = 'https://placehold.co/120x90/1a1a2e/eaeaea?text=Video'; }}
            />
            <div className="flex-1">
              <div className="font-semibold text-slate-900">{item.title}</div>
              <div className="text-sm text-slate-600 mt-1">by {item.creator} • {item.views} views</div>
              <div className="flex gap-2 mt-3">
                <button onClick={() => onModerate(item.id, 'approve')} className="px-3 py-1 rounded-lg bg-emerald-100 hover:bg-emerald-200 text-emerald-700 text-sm font-medium transition-colors">Approve</button>
                <button onClick={() => onModerate(item.id, 'reject')} className="px-3 py-1 rounded-lg bg-rose-100 hover:bg-rose-200 text-rose-700 text-sm font-medium transition-colors">Reject</button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}