import React, { useState, useEffect } from "react";
import Navbar from "../../components/Navbar/Navbar.jsx";
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from "recharts";
import "./Transactions.css";

const COLORS = ["#3b82f6", "#f97316", "#10b981", "#f43f5e", "#8b5cf6"];

function Transactions() {
  const [transactions, setTransactions] = useState([]);
  const [sortBy, setSortBy] = useState("date");
  const [categoryFilter, setCategoryFilter] = useState("All");

  useEffect(() => {
    const storedTransactions = JSON.parse(localStorage.getItem("expenses")) || [];
    setTransactions(
      storedTransactions.map(exp => ({
        ...exp,
        date: exp.date || new Date().toISOString(),
      }))
    );
  }, []);

  // Filter by category
  const filteredTransactions =
    categoryFilter === "All"
      ? transactions
      : transactions.filter(t => t.category === categoryFilter);

  // Sort function
  const sortedTransactions = [...filteredTransactions].sort((a, b) => {
    if (sortBy === "date") return new Date(b.date) - new Date(a.date);
    if (sortBy === "amount") return b.amount - a.amount;
    if (sortBy === "title") return a.title.localeCompare(b.title);
    return 0;
  });

  // Prepare data for Pie chart
  const categoryTotals = {};
  transactions.forEach(t => {
    const cat = t.category || "Other";
    categoryTotals[cat] = (categoryTotals[cat] || 0) + Number(t.amount);
  });

  const chartData = Object.keys(categoryTotals).map(cat => ({
    name: cat,
    value: categoryTotals[cat],
  }));

  const categories = ["All", ...new Set(transactions.map(t => t.category || "Other"))];

  return (
    <>
      <Navbar />
      <div className="transactions-container">
        <h1>Transactions</h1>

        <div className="dashboard-top">
          <div className="sort-options">
            <label>Sort by:</label>
            <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
              <option value="date">Date</option>
              <option value="amount">Amount</option>
              <option value="title">Title</option>
            </select>
          </div>

          <div className="filter-options">
            <label>Category:</label>
            <select value={categoryFilter} onChange={(e) => setCategoryFilter(e.target.value)}>
              {categories.map((cat, i) => (
                <option key={i} value={cat}>{cat}</option>
              ))}
            </select>
          </div>
        </div>

        <div className="chart-container">
          <ResponsiveContainer width="100%" height={250}>
            <PieChart>
              <Pie
                data={chartData}
                dataKey="value"
                nameKey="name"
                cx="50%"
                cy="50%"
                outerRadius={80}
                fill="#8884d8"
                label
              >
                {chartData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>

        {sortedTransactions.length === 0 ? (
          <p className="no-transactions">
            No transactions yet. Add an expense to see it here!
          </p>
        ) : (
          <div className="transactions-list">
            {sortedTransactions.map((t, index) => (
              <div className="transaction-item" key={index}>
                <p className="title">{t.title}</p>
                <p className="category">{t.category || "Other"}</p>
                <p className="amount">${Number(t.amount).toFixed(2)}</p>
                <p className="date">{new Date(t.date).toLocaleDateString()}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </>
  );
}

export default Transactions;
