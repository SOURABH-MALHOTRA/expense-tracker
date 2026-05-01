import React from 'react';

const ExpenseTable = ({ expenses, loading }) => {
  if (loading) return <div className="text-center py-10 text-slate-500 animate-pulse">Updating records...</div>;

  return (
    <div className="bg-[#1e293b]/40 backdrop-blur-md rounded-2xl border border-slate-700/50 overflow-hidden shadow-xl">
      <table className="w-full text-left border-collapse">
        <thead className="bg-[#0f172a]/50 text-slate-500 text-[11px] uppercase tracking-widest font-bold">
          <tr>
            <th className="px-6 py-4">Date</th>
            <th className="px-6 py-4">Category</th>
            <th className="px-6 py-4">Description</th>
            <th className="px-6 py-4 text-right">Amount</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-700/30 text-sm text-slate-300">
          {expenses.map((exp) => (
            <tr key={exp._id} className="hover:bg-slate-700/20 transition-colors group">
              <td className="px-6 py-4 whitespace-nowrap opacity-70">{new Date(exp.date).toLocaleDateString()}</td>
              <td className="px-6 py-4">
                <span className="bg-purple-500/10 text-purple-400 border border-purple-500/20 px-2 py-0.5 rounded-md text-[10px] font-bold uppercase">
                  {exp.category}
                </span>
              </td>
              <td className="px-6 py-4 italic text-slate-400">{exp.description || '-'}</td>
              <td className="px-6 py-4 text-right font-bold text-white group-hover:text-purple-400 transition-colors">
                ₹{exp.amount.toLocaleString()}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default ExpenseTable;