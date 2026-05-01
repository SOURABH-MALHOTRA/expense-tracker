import React, { useState, useEffect } from 'react';
import axios from 'axios';
import Navbar from "./components/Navbar.jsx";
import ExpenseForm from "./components/ExpenseForm.jsx";
import ExpenseFilters from "./components/ExpenseFilters.jsx";
import ExpenseTable from "./components/ExpenseTable.jsx";
import SummaryCard from "./components/SummaryCard.jsx";

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';
const API_URL = `${API_BASE_URL}/expenses`;

const App = () => {
  const [expenses, setExpenses] = useState([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(false);
  const [filters, setFilters] = useState({ category: '', sort: 'date_desc' });

  const fetchExpenses = async () => {
    setLoading(true);
    try {
      const response = await axios.get(API_URL, { params: filters });
      setExpenses(response.data.expenses);
      setTotal(response.data.total);
    } catch (err) {
      console.error("Error fetching data", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchExpenses();
  }, [filters]);

  return (
    <div className="min-h-screen bg-[#0f172a] text-slate-200 font-sans pb-10">
      <Navbar />
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-1">
            <ExpenseForm onExpenseAdded={fetchExpenses} />
          </div>
          <div className="lg:col-span-2 space-y-6">
            <SummaryCard total={total} count={expenses.length} expenses={expenses} />
            <ExpenseFilters filters={filters} setFilters={setFilters} />
            <ExpenseTable expenses={expenses} loading={loading} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default App;