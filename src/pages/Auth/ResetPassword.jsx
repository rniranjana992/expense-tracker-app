import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { getUsers, saveUsers } from "../../utils/auth";
import "./Auth.css";

function ResetPassword() {
  const navigate = useNavigate();
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");

  const email = localStorage.getItem("resetEmail");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (password !== confirm) return alert("Passwords do not match");

    const users = getUsers();
    const updated = users.map((u) =>
      u.email === email ? { ...u, password } : u
    );

    saveUsers(updated);

    alert("Password updated!");
    navigate("/login");
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <h2>Reset Password</h2>

        <form onSubmit={handleSubmit}>
          <div className="input-group">
            <label>New Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          <div className="input-group">
            <label>Confirm Password</label>
            <input
              type="password"
              value={confirm}
              onChange={(e) => setConfirm(e.target.value)}
              required
            />
          </div>

          <button className="auth-btn">Update</button>
        </form>
      </div>
    </div>
  );
}

export default ResetPassword;
