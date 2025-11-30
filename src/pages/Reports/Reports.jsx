import React, { useEffect, useState, useRef } from "react";
import Navbar from "../../components/Navbar/Navbar.jsx";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer
} from "recharts";
import "./Reports.css";

function Reports() {
  const [transactions, setTransactions] = useState([]);
  const [budget, setBudget] = useState(0);
  const navbarRef = useRef(null);
  const [topPadding, setTopPadding] = useState(100);

  const fetchData = () => {
    const storedExpenses = JSON.parse(localStorage.getItem("expenses")) || [];
    setTransactions(storedExpenses.reverse());
    const storedBudget = Number(localStorage.getItem("budget")) || 0;
    setBudget(storedBudget);
  };

  useEffect(() => {
    if (navbarRef.current) setTopPadding(navbarRef.current.offsetHeight + 80); // extra spacing
    fetchData();

    const handleStorageChange = (e) => {
      if (e.key === "expenses" || e.key === "budget") fetchData();
    };
    window.addEventListener("storage", handleStorageChange);
    return () => window.removeEventListener("storage", handleStorageChange);
  }, []);

  const totalExpenses = transactions.reduce((sum, t) => sum + Number(t.amount), 0);
  const remainingBudget = budget - totalExpenses;

  const months = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
  const monthlyData = months.map((month, idx) => {
    const monthNumber = idx + 1;
    const monthExpenses = transactions.filter(
      t => new Date(t.date || new Date()).getMonth() + 1 === monthNumber
    );
    return { month, total: monthExpenses.reduce((sum, item) => sum + Number(item.amount), 0) };
  });

  const categories = [...new Set(transactions.map(t => t.title))];
  const categoryData = categories.map(cat => ({
    name: cat,
    value: transactions.filter(t => t.title === cat).reduce((sum, item) => sum + Number(item.amount), 0)
  }));

  const COLORS = ["#4a90e2", "#50e3c2", "#f5a623", "#e94e77", "#9013fe", "#f8e71c"];

  return (
    <>
      <div ref={navbarRef}><Navbar /></div>

      <div className="page-container" style={{ paddingTop: `${topPadding}px` }}>
        <header className="reports-header">
          <h1>Reports</h1>
          <p>Track your spending, trends, and categories at a glance.</p>
        </header>

        {transactions.length === 0 ? (
          <p className="no-transactions">No transactions yet. Start adding your expenses!</p>
        ) : (
          <>
            <section className="summary-section">
              <div className="summary-card">
                <h4>Total Expenses</h4>
                <p>${totalExpenses.toLocaleString()}</p>
              </div>
              <div className="summary-card">
                <h4>Remaining Budget</h4>
                <p>${remainingBudget.toLocaleString()}</p>
              </div>
              <div className="summary-card">
                <h4>Total Transactions</h4>
                <p>{transactions.length}</p>
              </div>
            </section>

            <section className="charts-section">
              <div className="chart-card">
                <h3>Monthly Spending</h3>
                <ResponsiveContainer width="100%" height={250}>
                  <LineChart data={monthlyData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" />
                    <YAxis />
                    <Tooltip formatter={(value) => `$${value.toLocaleString()}`} />
                    <Line type="monotone" dataKey="total" stroke="#4a90e2" strokeWidth={3} />
                  </LineChart>
                </ResponsiveContainer>
              </div>

              <div className="chart-card">
                <h3>Category Breakdown</h3>
                <ResponsiveContainer width="100%" height={250}>
                  <PieChart>
                    <Pie
                      data={categoryData}
                      dataKey="value"
                      nameKey="name"
                      cx="50%"
                      cy="50%"
                      outerRadius={80}
                      label={(entry) => entry.name}
                    >
                      {categoryData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip formatter={(value) => `$${value.toLocaleString()}`} />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            </section>

            <section className="transactions-section">
              <h3>Recent Transactions</h3>
              <div className="table-wrapper">
                <table>
                  <thead>
                    <tr>
                      <th>Title</th>
                      <th>Amount ($)</th>
                      <th>Date</th>
                    </tr>
                  </thead>
                  <tbody>
                    {transactions.slice(0, 10).map((t, idx) => (
                      <tr key={idx}>
                        <td>{t.title}</td>
                        <td>{Number(t.amount).toLocaleString()}</td>
                        <td>{new Date(t.date).toLocaleDateString()}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
          </>
        )}
      </div>
    </>
  );
}

export default Reports;
