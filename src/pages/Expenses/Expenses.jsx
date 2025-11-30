import React, { useEffect, useState } from "react";

function Expenses() {
  const [expenses, setExpenses] = useState([]);
  const [editExpense, setEditExpense] = useState(null); // Track expense being edited
  const [formData, setFormData] = useState({ name: "", amount: "", date: "" });

  // Load expenses from localStorage
  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("expenses")) || [];
    setExpenses(saved);
  }, []);

  const saveToLocalStorage = (data) => {
    localStorage.setItem("expenses", JSON.stringify(data));
  };

  // Delete expense
  const deleteExpense = (id) => {
    const updated = expenses.filter((e) => e.id !== id);
    setExpenses(updated);
    saveToLocalStorage(updated);
  };

  // Start editing an expense
  const startEdit = (expense) => {
    setEditExpense(expense.id);
    setFormData({ name: expense.name, amount: expense.amount, date: expense.date });
  };

  // Save edited expense
  const saveEdit = () => {
    if (!formData.name || !formData.amount || !formData.date) return;

    const updated = expenses.map((e) =>
      e.id === editExpense ? { ...e, ...formData } : e
    );
    setExpenses(updated);
    saveToLocalStorage(updated);
    setEditExpense(null);
    setFormData({ name: "", amount: "", date: "" });
  };

  const total = expenses.reduce((sum, e) => sum + Number(e.amount), 0);

  return (
    <div className="expenses-container">
      <h1>Your Expenses</h1>
      <p>
        Total Spent: <span>${total}</span>
      </p>

      <div className="expenses-list">
        {expenses.length === 0 ? (
          <div className="empty-state">
            No expenses found.
            <br />
            Start adding your expenses to track your spending!
          </div>
        ) : (
          expenses.map((item) => (
            <div key={item.id} className="expense-card">
              {editExpense === item.id ? (
                // Edit Form
                <div className="edit-form">
                  <input
                    type="text"
                    placeholder="Expense name"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  />
                  <input
                    type="number"
                    placeholder="Amount"
                    value={formData.amount}
                    onChange={(e) => setFormData({ ...formData, amount: e.target.value })}
                  />
                  <input
                    type="date"
                    value={formData.date}
                    onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                  />
                  <div className="form-actions">
                    <button onClick={saveEdit}>Save</button>
                    <button onClick={() => setEditExpense(null)}>Cancel</button>
                  </div>
                </div>
              ) : (
                <>
                  <div className="expense-info">
                    <strong>{item.name}</strong>
                    <p>{item.date}</p>
                  </div>
                  <div className="expense-actions">
                    <p>${item.amount}</p>
                    <div className="action-buttons">
                      <button onClick={() => startEdit(item)}>Edit</button>
                      <button onClick={() => deleteExpense(item.id)}>Delete</button>
                    </div>
                  </div>
                </>
              )}
            </div>
          ))
        )}
      </div>

      {/* Styles */}
      <style>{`
        .expenses-container {
          min-height: 100vh;
          padding: 50px 20px;
          background: linear-gradient(135deg, #e7ecff, #f3f6ff);
          text-align: center;
        }
        h1 { font-size: 36px; font-weight: 700; margin-bottom: 10px; color: #1e293b; }
        p { font-size: 19px; margin-bottom: 35px; color: #475569; }
        p span { color: #2563eb; font-weight: 700; font-size: 21px; }
        .expenses-list { max-width: 720px; margin: 0 auto; display: flex; flex-direction: column; gap: 22px; }
        .empty-state { background: #fff; padding: 55px 25px; border-radius: 18px; color: #64748b; font-size: 19px; font-weight: 500; box-shadow: 0 10px 28px rgba(0,0,0,0.12); }
        .expense-card { background: #fff; padding: 22px 25px; border-radius: 16px; box-shadow: 0 6px 18px rgba(0,0,0,0.10); display: flex; justify-content: space-between; align-items: center; transition: transform 0.25s ease, box-shadow 0.25s ease; cursor: pointer; }
        .expense-card:hover { transform: translateY(-6px); box-shadow: 0 12px 26px rgba(0,0,0,0.15); }
        .expense-info strong { font-size: 18.5px; color: #0f172a; }
        .expense-info p { margin-top: 6px; font-size: 14.5px; color: #64748b; }
        .expense-actions { text-align: right; }
        .expense-actions p { font-size: 18px; font-weight: 700; color: #1d4ed8; margin-bottom: 6px; }
        .action-buttons button { margin-left: 6px; padding: 6px 14px; border-radius: 8px; border: none; font-size: 13px; cursor: pointer; transition: 0.2s ease; }
        .action-buttons button:first-child { background: #4f46e5; color: #fff; }
        .action-buttons button:first-child:hover { background: #4338ca; }
        .action-buttons button:last-child { background: #ef4444; color: #fff; }
        .action-buttons button:last-child:hover { background: #dc2626; }
        .edit-form { display: flex; flex-direction: column; gap: 8px; }
        .edit-form input { padding: 8px 12px; border-radius: 8px; border: 1px solid #d1d5db; font-size: 14px; }
        .form-actions { display: flex; justify-content: flex-end; gap: 8px; margin-top: 6px; }
        .form-actions button { padding: 6px 14px; border-radius: 8px; border: none; cursor: pointer; font-size: 14px; }
        .form-actions button:first-child { background: #4f46e5; color: #fff; }
        .form-actions button:first-child:hover { background: #4338ca; }
        .form-actions button:last-child { background: #d1d5db; color: #111827; }
      `}</style>
    </div>
  );
}

export default Expenses;
