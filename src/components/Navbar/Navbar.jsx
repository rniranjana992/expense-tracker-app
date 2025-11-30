import React from "react";
import { NavLink } from "react-router-dom";
import "./Navbar.css";

function Navbar() {
  return (
    <nav className="navbar">
      <div className="navbar-logo">ExpenseTracker</div>
      <ul className="navbar-links">
        <li>
          <NavLink to="/dashboard" className={({ isActive }) => isActive ? "active" : ""}>Dashboard</NavLink>
        </li>
        <li>
          <NavLink to="/add-expense" className={({ isActive }) => isActive ? "active" : ""}>Add Expense</NavLink>
        </li>
        <li>
          <NavLink to="/budgets" className={({ isActive }) => isActive ? "active" : ""}>Budgets</NavLink>
        </li>
        <li>
          <NavLink to="/categories" className={({ isActive }) => isActive ? "active" : ""}>Categories</NavLink>
        </li>
        <li>
          <NavLink to="/transactions" className={({ isActive }) => isActive ? "active" : ""}>Transactions</NavLink>
        </li>
        <li>
          <NavLink to="/reports" className={({ isActive }) => isActive ? "active" : ""}>Reports</NavLink>
        </li>
        <li>
          <NavLink to="/bills" className={({ isActive }) => isActive ? "active" : ""}>Bills</NavLink>
        </li>
        <li>
          <NavLink to="/goals" className={({ isActive }) => isActive ? "active" : ""}>Goals</NavLink>
        </li>
        <li>
          <NavLink to="/settings" className={({ isActive }) => isActive ? "active" : ""}>Settings</NavLink>
        </li>
        <li>
          <NavLink to="/login" className={({ isActive }) => isActive ? "active" : ""}>Login</NavLink>
        </li>
        <li>
          <NavLink to="/signup" className={({ isActive }) => isActive ? "active" : ""}>Signup</NavLink>
        </li>
      </ul>
    </nav>
  );
}

export default Navbar;
