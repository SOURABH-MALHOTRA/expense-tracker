import React, { useState } from "react";
import axios from "axios";
import { v4 as uuidv4 } from "uuid";

const ExpenseForm = ({ onExpenseAdded }) => {
  const [formData, setFormData] = useState({
    amount: "",
    category: "",
    description: "",
    date: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (parseFloat(formData.amount) <= 0) {
      setError("Amount must be a positive number.");
      return;
    }

    setIsSubmitting(true);
    try {
      const payload = { ...formData, idempotencyKey: uuidv4() };
      await axios.post(
        `${import.meta.env.VITE_API_URL || "http://localhost:5000"}/expenses`,
        payload,
      );
      setFormData({ amount: "", category: "", description: "", date: "" });
      onExpenseAdded();
    } catch (err) {
      setError(err.response?.data?.error || "Failed to save expense");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="bg-[#1e293b] p-6 rounded-2xl border border-slate-700 shadow-xl">
      <h2 className="text-xl font-bold mb-6 bg-gradient-to-r from-purple-400 to-indigo-400 bg-clip-text text-transparent">
        Add Expense
      </h2>
      {error && (
        <div className="mb-4 p-3 bg-red-500/10 border border-red-500/50 text-red-400 text-xs rounded-lg">
          {error}
        </div>
      )}
      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          type="number"
          step="0.01"
          required
          placeholder="Amount"
          className="w-full bg-[#0f172a] border border-slate-600 rounded-lg p-2.5 outline-none focus:ring-2 focus:ring-purple-500"
          value={formData.amount}
          onChange={(e) => setFormData({ ...formData, amount: e.target.value })}
        />
        <input
          type="text"
          required
          placeholder="Category (e.g. Food)"
          className="w-full bg-[#0f172a] border border-slate-600 rounded-lg p-2.5 outline-none focus:ring-2 focus:ring-purple-500"
          value={formData.category}
          onChange={(e) =>
            setFormData({ ...formData, category: e.target.value })
          }
        />
        <input
          type="date"
          required
          className={`w-full bg-[#0f172a] border border-slate-600 rounded-lg p-2.5 outline-none focus:ring-2 focus:ring-purple-500 transition-all ${
            !formData.date ? "text-slate-500" : "text-slate-200"
          }`}
          value={formData.date}
          onChange={(e) => setFormData({ ...formData, date: e.target.value })}
        />
        <textarea
          placeholder="Description (Optional)"
          className="w-full bg-[#0f172a] border border-slate-600 rounded-lg p-2.5 outline-none focus:ring-2 focus:ring-purple-500"
          rows="3"
          value={formData.description}
          onChange={(e) =>
            setFormData({ ...formData, description: e.target.value })
          }
        />
        <button
          disabled={isSubmitting}
          className="w-full bg-gradient-to-r from-purple-600 to-indigo-600 py-3 rounded-lg font-semibold shadow-lg hover:opacity-90 disabled:opacity-50 transition-all"
        >
          {isSubmitting ? "Saving..." : "Add Expense"}
        </button>
      </form>
    </div>
  );
};

export default ExpenseForm;
