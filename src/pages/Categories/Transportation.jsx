import React from "react";
import "./CategoryPage.css";

function Transportation() {
  return (
    <div className="category-page-container">
      <h1 className="category-title">Transportation</h1>

      <div className="category-summary">
        <div className="summary-card">
          <h3>Fuel</h3>
          <p>₹2,400</p>
        </div>

        <div className="summary-card">
          <h3>Taxi / Cab</h3>
          <p>₹650</p>
        </div>

        <div className="summary-card">
          <h3>Maintenance</h3>
          <p>₹500</p>
        </div>
      </div>

      <div className="recent-expenses">
        <h2>Recent Expenses</h2>

        <ul>
          <li><span>Bike Service</span><strong>₹500</strong></li>
          <li><span>Fuel - BPCL</span><strong>₹300</strong></li>
        </ul>
      </div>
    </div>
  );
}

export default Transportation;
