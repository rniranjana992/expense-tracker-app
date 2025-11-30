import React, { useState, useEffect } from "react";
import "./Dashboard.css";

function Dashboard() {
  const [expenses, setExpenses] = useState([]);
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    const storedExpenses = JSON.parse(localStorage.getItem("expenses")) || [];
    const storedCategories = JSON.parse(localStorage.getItem("categories")) || [];
    setExpenses(storedExpenses);
    setCategories(storedCategories);
  }, []);

  const totalExpense = expenses.reduce((sum, exp) => sum + exp.amount, 0);

  // Group expenses by category
  const categoryTotals = categories.map((cat) => {
    const catExpenses = expenses.filter((exp) => exp.category === cat.name);
    const catTotal = catExpenses.reduce((sum, e) => sum + e.amount, 0);
    return { ...cat, total: catTotal };
  });

  return (
    <div className="dashboard-container">
      <h1>Dashboard</h1>

      <div className="summary-cards">
        <div className="card total-expense">
          <h3>Total Expenses</h3>
          <p>${totalExpense.toFixed(2)}</p>
        </div>

        {categoryTotals.map((cat, index) => (
          <div className="card" key={index}>
            <h4>{cat.name}</h4>
            <p>${cat.total.toFixed(2)}</p>
          </div>
        ))}
      </div>

      <div className="recent-expenses">
        <h2>Recent Expenses</h2>
        {expenses.length === 0 ? (
          <p>No expenses added yet.</p>
        ) : (
          <table>
            <thead>
              <tr>
                <th>Title</th>
                <th>Amount ($)</th>
                <th>Category</th>
                <th>Date</th>
              </tr>
            </thead>
            <tbody>
              {expenses
                .slice()
                .reverse()
                .map((exp, index) => (
                  <tr key={index}>
                    <td>{exp.title}</td>
                    <td>{exp.amount.toFixed(2)}</td>
                    <td>{exp.category}</td>
                    <td>{new Date(exp.date).toLocaleDateString()}</td>
                  </tr>
                ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}

export default Dashboard;
