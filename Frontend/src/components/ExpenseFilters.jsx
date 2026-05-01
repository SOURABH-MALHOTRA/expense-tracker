import React from 'react';
import { Search, SortDesc } from 'lucide-react';

const ExpenseFilters = ({ filters, setFilters }) => {
  return (
    <div className="flex flex-col md:flex-row gap-4">
      <div className="flex-1 relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" size={18} />
        <input type="text" placeholder="Filter by category..." className="w-full bg-[#1e293b] border border-slate-700 rounded-xl py-2.5 pl-10 pr-4 outline-none focus:border-purple-500 text-sm" value={filters.category} onChange={(e) => setFilters({...filters, category: e.target.value})} />
      </div>
      <div className="flex items-center gap-2 bg-[#1e293b] border border-slate-700 rounded-xl px-3 py-2">
        <SortDesc className="text-purple-400" size={18} />
        <select className="bg-transparent outline-none text-sm cursor-pointer" value={filters.sort} onChange={(e) => setFilters({...filters, sort: e.target.value})}>
          <option value="date_desc" className="bg-[#0f172a] text-slate-200">Newest First</option>
          <option value="date_asc" className="bg-[#0f172a] text-slate-200">Oldest First</option>
        </select>
      </div>
    </div>
  );
};

export default ExpenseFilters;