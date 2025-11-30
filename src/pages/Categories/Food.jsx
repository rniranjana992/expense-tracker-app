import React from "react";
import "./CategoryPage.css";

function Food() {
  return (
    <div className="category-page-container">
      <h1 className="category-title">Food</h1>

      <div className="category-summary">
        <div className="summary-card">
          <h3>Total Spent</h3>
          <p>₹4,520</p>
        </div>

        <div className="summary-card">
          <h3>Monthly Budget</h3>
          <p>₹6,000</p>
        </div>

        <div className="summary-card">
          <h3>Remaining</h3>
          <p>₹1,480</p>
        </div>
      </div>

      <div className="recent-expenses">
        <h2>Recent Expenses</h2>

        <ul>
          <li><span>Pizza from Dominos</span><strong>₹450</strong></li>
          <li><span>Groceries</span><strong>₹2,100</strong></li>
          <li><span>Zomato Order</span><strong>₹380</strong></li>
        </ul>
      </div>
    </div>
  );
}

export default Food;
