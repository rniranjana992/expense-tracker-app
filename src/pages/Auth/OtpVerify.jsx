import React, { useState, useRef } from "react";
import { useNavigate } from "react-router-dom";
import "./Auth.css";

function OtpVerify() {
  const navigate = useNavigate();
  const [otp, setOtp] = useState(["", "", "", ""]);
  const refs = useRef([]);

  const handleSubmit = (e) => {
    e.preventDefault();

    const userOTP = localStorage.getItem("resetOTP");

    if (otp.join("") !== userOTP) {
      alert("Invalid OTP");
      return;
    }

    navigate("/reset-password");
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <h2>Verify OTP</h2>

        <form onSubmit={handleSubmit}>
          <div className="otp-inputs">
            {otp.map((val, i) => (
              <input
                key={i}
                maxLength="1"
                ref={(el) => (refs.current[i] = el)}
                value={val}
                onChange={(e) => {
                  const newOtp = [...otp];
                  newOtp[i] = e.target.value;
                  setOtp(newOtp);
                  if (i < 3 && e.target.value) refs.current[i + 1].focus();
                }}
              />
            ))}
          </div>

          <button className="auth-btn">Verify</button>
        </form>
      </div>
    </div>
  );
}
export default OtpVerify;
