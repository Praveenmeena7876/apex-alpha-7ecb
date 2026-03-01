import { useState } from 'react';
import * as Icons from 'lucide-react';

const Icon = ({ name, ...props }) => {
  const LucideIcon = Icons?.[name] || Icons.HelpCircle;
  return <LucideIcon {...props} />;
};

export default function UserTable({ users, onAction }) {
  const [search, setSearch] = useState('');
  const filtered = users.filter(u => u.name.toLowerCase().includes(search.toLowerCase()));

  return (
    <div className="bg-white/60 backdrop-blur-lg rounded-2xl border border-slate-200 shadow-soft overflow-hidden">
      <div className="p-4 border-b border-slate-200 flex items-center justify-between">
        <input
          value={search}
          onChange={e => setSearch(e.target.value)}
          placeholder="Search users..."
          className="px-4 py-2 rounded-lg bg-slate-100 text-slate-900 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500"
        />
        <span className="text-sm text-slate-600">{filtered.length} users</span>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="bg-slate-50">
            <tr>
              <th className="px-4 py-3 text-left font-medium text-slate-700">User</th>
              <th className="px-4 py-3 text-left font-medium text-slate-700">Role</th>
              <th className="px-4 py-3 text-left font-medium text-slate-700">Status</th>
              <th className="px-4 py-3 text-left font-medium text-slate-700">Joined</th>
              <th className="px-4 py-3 text-left font-medium text-slate-700">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map(u => (
              <tr key={u.id} className="border-t border-slate-200 hover:bg-slate-50 transition-colors">
                <td className="px-4 py-3 flex items-center gap-3">
                  <img
                    src={`https://images.unsplash.com/photo-${u.avatar}?w=40&h=40&fit=crop&auto=format`}
                    alt={u.name}
                    className="w-10 h-10 rounded-full object-cover"
                    onError={e => { e.target.onerror = null; e.target.src = 'https://placehold.co/40x40/1a1a2e/eaeaea?text=U'; }}
                  />
                  <div>
                    <div className="font-semibold text-slate-900">{u.name}</div>
                    <div className="text-slate-500">{u.email}</div>
                  </div>
                </td>
                <td className="px-4 py-3 text-slate-700">{u.role}</td>
                <td className="px-4 py-3">
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${u.status === 'active' ? 'bg-emerald-100 text-emerald-700' : 'bg-rose-100 text-rose-700'}`}>{u.status}</span>
                </td>
                <td className="px-4 py-3 text-slate-600">{u.joined}</td>
                <td className="px-4 py-3 flex gap-2">
                  <button onClick={() => onAction(u.id, 'suspend')} className="p-2 rounded-lg bg-slate-100 hover:bg-slate-200 transition-colors"><Icon name="Pause" className="w-4 h-4 text-slate-700" /></button>
                  <button onClick={() => onAction(u.id, 'ban')} className="p-2 rounded-lg bg-rose-100 hover:bg-rose-200 transition-colors"><Icon name="Ban" className="w-4 h-4 text-rose-600" /></button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}