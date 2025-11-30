import React, { useState, useEffect, useRef } from "react";
import Navbar from "../../components/Navbar/Navbar.jsx";
import "./AddExpense.css";

function AddExpense() {
  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("");
  const [categories, setCategories] = useState([]);
  const navbarRef = useRef(null);
  const [topPadding, setTopPadding] = useState(100);

  useEffect(() => {
    if (navbarRef.current) {
      setTopPadding(navbarRef.current.offsetHeight + 20);
    }
  }, [navbarRef.current]);

  useEffect(() => {
    const storedCategories = JSON.parse(localStorage.getItem("categories")) || [];
    setCategories(storedCategories);
    if (storedCategories.length > 0) setCategory(storedCategories[0].name);
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    const newExpense = {
      title,
      amount: Number(amount),
      category,
      date: new Date().toISOString()
    };
    const existingExpenses = JSON.parse(localStorage.getItem("expenses")) || [];
    localStorage.setItem("expenses", JSON.stringify([...existingExpenses, newExpense]));
    setTitle("");
    setAmount("");
    setCategory(categories.length > 0 ? categories[0].name : "");
    alert("Expense added successfully!");
  };

  return (
    <>
      <div ref={navbarRef}><Navbar /></div>

      <div className="page-container" style={{ paddingTop: `${topPadding}px` }}>
        <div className="form-card small-card">
          <h1>Add Expense</h1>
          <form className="form-container" onSubmit={handleSubmit}>
            <div className="input-group">
              <label>Title</label>
              <input
                type="text"
                placeholder="Enter expense title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                required
              />
            </div>

            <div className="input-group">
              <label>Amount</label>
              <input
                type="number"
                placeholder="Enter amount"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                required
              />
            </div>

            <div className="input-group">
              <label>Category</label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                required
              >
                {categories.map((cat, index) => (
                  <option key={index} value={cat.name}>{cat.name}</option>
                ))}
              </select>
            </div>

            <button type="submit" className="primary-btn">Add Expense</button>
          </form>

          {/* Direct link to Goals page */}
          <div className="card-link">
            <p>
              Want to check your goals?{" "}
              <a href="/goals" className="link-btn">Go to Goals</a>
            </p>
          </div>
        </div>
      </div>
    </>
  );
}

export default AddExpense;
