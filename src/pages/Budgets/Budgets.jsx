import React, { useState, useEffect } from "react";
import Navbar from "../../components/Navbar/Navbar.jsx";
import "./Budgets.css";

function Budgets() {
  const [budget, setBudget] = useState("");
  const [savedBudget, setSavedBudget] = useState(0);

  useEffect(() => {
    const storedBudget = Number(localStorage.getItem("budget")) || 0;
    setSavedBudget(storedBudget);
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    const newBudget = Number(budget);
    localStorage.setItem("budget", newBudget);
    setSavedBudget(newBudget);
    setBudget("");
    alert("Budget saved!");
  };

  return (
    <>
      <Navbar />
      <div className="budgets-page">
        <div className="budgets-card">
          <h1>Set Your Monthly Budget</h1>
          <form className="budgets-form" onSubmit={handleSubmit}>
            <div className="input-group">
              <label>Budget Amount</label>
              <input
                type="number"
                placeholder="Enter your monthly budget"
                value={budget}
                onChange={(e) => setBudget(e.target.value)}
                required
              />
            </div>
            <button type="submit" className="primary-btn">Save Budget</button>
          </form>

          {savedBudget > 0 && (
            <p className="current-budget">
              💰 Current Budget: ${savedBudget}
            </p>
          )}
        </div>
      </div>
    </>
  );
}

export default Budgets;
