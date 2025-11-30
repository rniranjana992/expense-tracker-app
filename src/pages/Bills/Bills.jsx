import React, { useState } from "react";
import Navbar from "../../components/Navbar/Navbar";
import { FaBolt, FaWifi, FaHome, FaTint, FaPlus } from "react-icons/fa";
import { CSSTransition, TransitionGroup } from "react-transition-group";
import "./Bills.css";

const categoryIcons = {
  Electricity: <FaBolt />,
  Internet: <FaWifi />,
  Rent: <FaHome />,
  Water: <FaTint />,
  Other: <FaPlus />,
};

const categoryColors = {
  Electricity: "#FFD700",
  Internet: "#4FC3F7",
  Rent: "#FF8A65",
  Water: "#81C784",
  Other: "#BA68C8",
};

function Bills() {
  const [bills, setBills] = useState([
    { id: 1, name: "Electricity", amount: 60, due: "2025-12-01", category: "Electricity" },
    { id: 2, name: "Internet", amount: 40, due: "2025-11-28", category: "Internet" },
    { id: 3, name: "Rent", amount: 300, due: "2025-12-05", category: "Rent" },
  ]);

  const [modalBill, setModalBill] = useState(null);
  const [isEdit, setIsEdit] = useState(false);
  const [formData, setFormData] = useState({ name: "", amount: "", due: "", category: "" });

  const calculateDaysLeft = (dueDate) => {
    const today = new Date();
    const due = new Date(dueDate);
    return Math.ceil((due - today) / (1000 * 60 * 60 * 24));
  };

  const openAddModal = () => {
    setFormData({ name: "", amount: "", due: "", category: "Other" });
    setIsEdit(false);
    setModalBill({});
  };

  const openEditModal = (bill) => {
    setFormData({ ...bill });
    setIsEdit(true);
    setModalBill(bill);
  };

  const handleSave = () => {
    if (isEdit) {
      setBills(bills.map((b) => (b.id === modalBill.id ? { ...b, ...formData } : b)));
    } else {
      const newBill = { ...formData, id: Date.now() };
      setBills([...bills, newBill]);
    }
    setModalBill(null);
  };

  const handleCloseModal = () => setModalBill(null);

  return (
    <>
      <Navbar />
      <div className="bills-page">
        <div className="bills-header">
          <h1 className="page-title">My Bills</h1>
          <button className="add-bill-btn" onClick={openAddModal}>
            <FaPlus /> Add Bill
          </button>
        </div>

        <TransitionGroup className="bills-grid">
          {bills.map((bill) => {
            const daysLeft = calculateDaysLeft(bill.due);
            const overdue = daysLeft < 0;
            return (
              <CSSTransition key={bill.id} timeout={300} classNames="bill-card-animation">
                <div className={`bill-card ${overdue ? "overdue" : ""}`} tabIndex={0}>
                  <div className="bill-header">
                    <div className="bill-icon" style={{ color: categoryColors[bill.category] || "#ccc" }}>
                      {categoryIcons[bill.category]}
                    </div>
                    <div className="bill-info">
                      <span className="bill-name">{bill.name}</span>
                      <span
                        className="bill-category"
                        style={{ backgroundColor: categoryColors[bill.category] || "#ccc" }}
                      >
                        {bill.category}
                      </span>
                    </div>
                  </div>
                  <div className="bill-body">
                    <span className="bill-amount">${bill.amount}</span>
                    <span className={`bill-due ${overdue ? "warning" : ""}`}>
                      {overdue ? "Overdue!" : `Due in ${daysLeft} day${daysLeft !== 1 ? "s" : ""}`}
                    </span>
                  </div>
                  <button className="edit-btn" onClick={() => openEditModal(bill)}>
                    Edit
                  </button>
                </div>
              </CSSTransition>
            );
          })}
        </TransitionGroup>

        {modalBill && (
          <div className="modal-overlay" onClick={handleCloseModal}>
            <div className="modal-content" onClick={(e) => e.stopPropagation()} role="dialog" aria-modal="true">
              <h2>{isEdit ? `Edit ${modalBill.name}` : "Add New Bill"}</h2>
              <form>
                <label htmlFor="name">Name</label>
                <input
                  id="name"
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  required
                />

                <label htmlFor="amount">Amount</label>
                <input
                  id="amount"
                  type="number"
                  value={formData.amount}
                  onChange={(e) => setFormData({ ...formData, amount: e.target.value })}
                  required
                />

                <label htmlFor="due">Due Date</label>
                <input
                  id="due"
                  type="date"
                  value={formData.due}
                  onChange={(e) => setFormData({ ...formData, due: e.target.value })}
                  required
                />

                <label htmlFor="category">Category</label>
                <select
                  id="category"
                  value={formData.category}
                  onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                >
                  {Object.keys(categoryColors).map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                </select>

                <div className="modal-actions">
                  <button type="button" className="save-btn" onClick={handleSave}>
                    Save
                  </button>
                  <button type="button" className="cancel-btn" onClick={handleCloseModal}>
                    Cancel
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </>
  );
}

export default Bills;
