import React from "react";
import "./CategoryPage.css";

function Utilities() {
  return (
    <div className="category-page-container">
      <h1 className="category-title">Utilities</h1>

      <div className="category-summary">
        <div className="summary-card">
          <h3>Electricity</h3>
          <p>₹1,200</p>
        </div>

        <div className="summary-card">
          <h3>Water Bill</h3>
          <p>₹350</p>
        </div>

        <div className="summary-card">
          <h3>Internet</h3>
          <p>₹900</p>
        </div>
      </div>

      <div className="recent-expenses">
        <h2>Recent Expenses</h2>

        <ul>
          <li><span>TNEB Bill</span><strong>₹1,200</strong></li>
          <li><span>Airtel Fiber</span><strong>₹900</strong></li>
        </ul>
      </div>
    </div>
  );
}

export default Utilities;
