import React from 'react';
import { TrendingUp, PieChart, Tag } from 'lucide-react';

const SummaryCard = ({ total, count, expenses }) => {
  const categoryTotals = expenses.reduce((acc, curr) => {
    acc[curr.category] = (acc[curr.category] || 0) + curr.amount;
    return acc;
  }, {});

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="bg-[#1e293b]/60 backdrop-blur-md p-6 rounded-2xl border border-slate-700/50 relative overflow-hidden shadow-lg">
          <p className="text-slate-400 text-xs font-bold uppercase tracking-wider">Total Expenses</p>
          <h3 className="text-3xl font-black text-white mt-2 italic">₹{total.toLocaleString()}</h3>
          <TrendingUp className="absolute right-4 bottom-4 text-purple-400/20" size={56} />
        </div>
        <div className="bg-[#1e293b]/60 backdrop-blur-md p-6 rounded-2xl border border-slate-700/50 relative overflow-hidden shadow-lg">
          <p className="text-slate-400 text-xs font-bold uppercase tracking-wider">Transactions</p>
          <h3 className="text-3xl font-black text-white mt-2 italic">{count}</h3>
          <PieChart className="absolute right-4 bottom-4 text-indigo-400/20" size={56} />
        </div>
      </div>
      
      <div className="bg-[#1e293b]/40 backdrop-blur-sm p-5 rounded-2xl border border-slate-700/50">
        <h4 className="text-[10px] font-black text-slate-500 uppercase tracking-[0.2em] mb-4 flex items-center gap-2">
          <Tag size={12}/> Category Breakdown
        </h4>
        <div className="flex flex-wrap gap-2">
          {Object.entries(categoryTotals).map(([cat, amt]) => (
            <div key={cat} className="bg-[#0f172a] px-3 py-1.5 rounded-xl border border-slate-700 text-xs flex items-center gap-2">
              <span className="text-slate-500">{cat}</span>
              <span className="text-purple-400 font-bold">₹{amt.toLocaleString()}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default SummaryCard;