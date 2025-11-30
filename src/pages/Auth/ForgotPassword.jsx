import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { getUsers } from "../../utils/auth";
import "./Auth.css";

function ForgotPassword() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    const users = getUsers();
    const user = users.find((u) => u.email === email);

    if (!user) return setMessage("No account exists for this email.");

    const otp = Math.floor(1000 + Math.random() * 9000).toString();
    localStorage.setItem("resetEmail", email);
    localStorage.setItem("resetOTP", otp);

    setMessage("OTP sent! (simulated)");

    setTimeout(() => navigate("/otp-verify"), 1000);
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <h2>Forgot Password</h2>

        {message && <div className="info-msg">{message}</div>}

        <form onSubmit={handleSubmit}>
          <div className="input-group">
            <label>Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <button className="auth-btn">Send OTP</button>
        </form>
      </div>
    </div>
  );
}

export default ForgotPassword;
