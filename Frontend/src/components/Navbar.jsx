import React from 'react';
import { Wallet } from 'lucide-react';

const Navbar = () => {
  return (
    <nav className="bg-[#1e293b]/50 backdrop-blur-md border-b border-slate-700 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="p-2 bg-purple-600 rounded-lg shadow-lg shadow-purple-500/20">
            <Wallet className="text-white" size={24} />
          </div>
          <span className="text-xl font-bold tracking-tight bg-gradient-to-r from-white to-slate-400 bg-clip-text text-transparent">
            FENMO <span className="text-purple-500 underline decoration-2 underline-offset-4">PRO</span>
          </span>
        </div>
        <div className="hidden md:flex gap-6 text-sm font-medium text-slate-400">
          <a href="#" className="hover:text-purple-400 transition-colors">Dashboard</a>
          <a href="#" className="hover:text-purple-400 transition-colors">Reports</a>
          <a href="#" className="hover:text-purple-400 transition-colors">Settings</a>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;