import React, { useState } from "react";
import "./AddExpense.css"; // keeping your current styling

function AddIncome() {
  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    const incomeEntry = {
      title,
      amount: Number(amount),
      type: "income",
      date: new Date().toISOString(),
    };

    const storedIncome = JSON.parse(localStorage.getItem("income")) || [];
    localStorage.setItem("income", JSON.stringify([...storedIncome, incomeEntry]));

    setTitle("");
    setAmount("");

    alert("Income added successfully!");
  };

  return (
    <div className="page-container fade-in">
      <h1 className="page-title">Add Income</h1>

      <form className="form-container card-style" onSubmit={handleSubmit}>
        {/* Title */}
        <div className="input-group">
          <label htmlFor="income-title">Title</label>
          <input
            id="income-title"
            type="text"
            placeholder="e.g. Salary, Freelance Work"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
          />
        </div>

        {/* Amount */}
        <div className="input-group">
          <label htmlFor="income-amount">Amount</label>
          <input
            id="income-amount"
            type="number"
            placeholder="Enter amount"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            required
          />
        </div>

        <button type="submit" className="primary-btn full-width">
          Add Income
        </button>
      </form>
    </div>
  );
}

export default AddIncome;
