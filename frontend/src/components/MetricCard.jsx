import * as Icons from 'lucide-react';

const Icon = ({ name, ...props }) => {
  const LucideIcon = Icons?.[name] || Icons.HelpCircle;
  return <LucideIcon {...props} />;
};

export default function MetricCard({ icon, label, value, change, trend }) {
  const trendColor = trend === 'up' ? 'text-emerald-600' : trend === 'down' ? 'text-rose-600' : 'text-slate-600';
  return (
    <div className="bg-white/60 backdrop-blur-lg rounded-2xl p-6 border border-slate-200 shadow-soft hover:shadow-lg transition-all duration-300">
      <div className="flex items-center justify-between mb-4">
        <div className="p-3 bg-indigo-50 rounded-xl">
          <Icon name={icon} className="w-6 h-6 text-indigo-600" />
        </div>
        <span className={`text-sm font-medium ${trendColor}`}>{change}</span>
      </div>
      <div className="text-2xl md:text-3xl font-bold text-slate-900">{value}</div>
      <div className="text-sm text-slate-600 mt-1">{label}</div>
    </div>
  );
}