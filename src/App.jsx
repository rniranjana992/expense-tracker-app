import React from "react";
import { BrowserRouter as Router, Routes, Route, useLocation, useParams } from "react-router-dom";
import Navbar from "./components/Navbar/Navbar";

// Pages
import Login from "./pages/Auth/Login/Login";
import Signup from "./pages/Auth/Signup/Signup";
import ForgotPassword from "./pages/Auth/ForgotPassword";
import Dashboard from "./pages/Dashboard/Dashboard";
import AddExpense from "./pages/AddExpense/AddExpense";
import Budgets from "./pages/Budgets/Budgets";
import Categories from "./pages/Categories/Categories";
import Transactions from "./pages/Transactions/Transactions";
import Reports from "./pages/Reports/Reports";
import Bills from "./pages/Bills/Bills";
import Goals from "./pages/Goals/Goals";
import Settings from "./pages/Settings/Settings";
import CategoryPage from "./pages/Categories/CategoryPage";

// Wrapper to extract the URL parameter
function CategoryRouteWrapper() {
  const { categoryName } = useParams();
  return <CategoryPage categoryName={categoryName} />;
}

function AppContent() {
  const location = useLocation();

  // Pages where navbar should NOT appear
  const noNavbarRoutes = ["/", "/login", "/signup", "/forgot-password"];
  const hideNavbar = noNavbarRoutes.includes(location.pathname);

  return (
    <>
      {!hideNavbar && <Navbar />}

      <Routes>
        {/* Auth pages */}
        <Route path="/" element={<Login />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />

        {/* Dynamic category page */}
        <Route path="/category/:categoryName" element={<CategoryRouteWrapper />} />

        {/* App pages */}
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/add-expense" element={<AddExpense />} />
        <Route path="/budgets" element={<Budgets />} />
        <Route path="/categories" element={<Categories />} />
        <Route path="/transactions" element={<Transactions />} />
        <Route path="/reports" element={<Reports />} />
        <Route path="/bills" element={<Bills />} />
        <Route path="/goals" element={<Goals />} />
        <Route path="/settings" element={<Settings />} />
      </Routes>
    </>
  );
}

export default function App() {
  return (
    <Router>
      <AppContent />
    </Router>
  );
}
