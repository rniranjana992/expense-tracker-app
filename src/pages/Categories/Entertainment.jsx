import React from "react";
import "./CategoryPage.css";

function Entertainment() {
  return (
    <div className="category-page-container">
      <h1 className="category-title">Entertainment</h1>

      <div className="category-summary">
        <div className="summary-card">
          <h3>OTT Subscriptions</h3>
          <p>₹499</p>
        </div>

        <div className="summary-card">
          <h3>Movies</h3>
          <p>₹600</p>
        </div>

        <div className="summary-card">
          <h3>Games</h3>
          <p>₹1,000</p>
        </div>
      </div>

      <div className="recent-expenses">
        <h2>Recent Expenses</h2>

        <ul>
          <li><span>Netflix</span><strong>₹649</strong></li>
          <li><span>Movie Tickets</span><strong>₹300</strong></li>
        </ul>
      </div>
    </div>
  );
}

export default Entertainment;
