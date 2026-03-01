import { Link } from 'react-router-dom';
import * as Icons from 'lucide-react';

const Icon = ({ name, ...props }) => {
  const LucideIcon = Icons?.[name] || Icons.HelpCircle;
  return <LucideIcon {...props} />;
};

export default function Header() {
  return (
    <header className="fixed bottom-0 left-0 right-0 z-50 bg-black/20 backdrop-blur-lg border-t border-white/10">
      <div className="container mx-auto px-4 py-3">
        <nav className="flex items-center justify-between">
          <Link to="/" className="text-white font-semibold text-lg">InstaTube</Link>
          <div className="flex items-center gap-4">
            <button className="text-white hover:text-cyan-400 transition-colors">
              <Icon name="Moon" className="w-5 h-5" />
            </button>
            <Link to="/notifications" className="text-white hover:text-cyan-400 transition-colors relative">
              <Icon name="Bell" className="w-5 h-5" />
              <span className="absolute -top-1 -right-1 w-2 h-2 bg-cyan-400 rounded-full"></span>
            </Link>
          </div>
        </nav>
      </div>
    </header>
  );
}