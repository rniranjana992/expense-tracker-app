import React, { useEffect, useState } from "react";
import "./CategoryPage.css";

function CategoryPage({ categoryName }) {
  const [expenses, setExpenses] = useState([]);

  useEffect(() => {
    const allExpenses = JSON.parse(localStorage.getItem("expenses")) || [];
    const filtered = allExpenses.filter(exp => exp.category === categoryName);
    setExpenses(filtered);
  }, [categoryName]);

  const totalSpent = expenses.reduce((acc, exp) => acc + exp.amount, 0);

  return (
    <div className="category-page-container">
      <h1 className="category-title">{categoryName}</h1>

      <div className="category-summary">
        <div className="summary-card">
          <h3>Total Spent</h3>
          <p>₹{totalSpent}</p>
        </div>
        {/* Add more summary cards as needed */}
      </div>

      <div className="recent-expenses">
        <h2>Recent Expenses</h2>
        <ul>
          {expenses.map((exp, idx) => (
            <li key={idx}>
              <span>{exp.title}</span>
              <strong>₹{exp.amount}</strong>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default CategoryPage;
