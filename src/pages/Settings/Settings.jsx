import React, { useState, useEffect } from "react";
import Navbar from "../../components/Navbar/Navbar.jsx";
import "./Settings.css";

function Settings() {
  const [profile, setProfile] = useState({ name: "", email: "" });
  const [notifications, setNotifications] = useState({ email: true, sms: false });
  const [showToast, setShowToast] = useState(false);

  // Load saved settings
  useEffect(() => {
    const storedProfile = JSON.parse(localStorage.getItem("profile")) || { name: "", email: "" };
    const storedNotifications = JSON.parse(localStorage.getItem("notifications")) || { email: true, sms: false };
    setProfile(storedProfile);
    setNotifications(storedNotifications);
  }, []);

  // Save profile and notifications to localStorage
  useEffect(() => {
    localStorage.setItem("profile", JSON.stringify(profile));
  }, [profile]);

  useEffect(() => {
    localStorage.setItem("notifications", JSON.stringify(notifications));
  }, [notifications]);

  const updateProfile = (field, value) => setProfile(prev => ({ ...prev, [field]: value }));
  const toggleNotification = (field) => setNotifications(prev => ({ ...prev, [field]: !prev[field] }));

  const handleSave = () => {
    setShowToast(true);
    setTimeout(() => setShowToast(false), 3000); // hide after 3 seconds
  };

  return (
    <div className="settings-page">
      <Navbar />

      <h1 className="settings-title">Settings</h1>

      <div className="settings-container">
        {/* Profile Section */}
        <Section title="Profile">
          <Item label="Name">
            <input type="text" value={profile.name} onChange={(e) => updateProfile("name", e.target.value)} />
          </Item>
          <Item label="Email">
            <input type="email" value={profile.email} onChange={(e) => updateProfile("email", e.target.value)} />
          </Item>
        </Section>

        {/* Notifications Section */}
        <Section title="Notifications">
          <Item label="Email Notifications">
            <input type="checkbox" checked={notifications.email} onChange={() => toggleNotification("email")} />
          </Item>
          <Item label="SMS Notifications">
            <input type="checkbox" checked={notifications.sms} onChange={() => toggleNotification("sms")} />
          </Item>
        </Section>

        {/* Account Section */}
        <Section title="Account">
          <div className="account-actions">
            <button className="settings-btn">Change Password</button>
            <button className="settings-btn delete">Delete Account</button>
          </div>
        </Section>
      </div>

      <div className="settings-save">
        <button className="settings-btn save" onClick={handleSave}>Save Settings</button>
      </div>

      {/* Toast Notification */}
      {showToast && <div className="toast">Settings saved successfully!</div>}
    </div>
  );
}

/* Reusable Components */
function Section({ title, children }) {
  return (
    <div className="settings-section">
      <h2>{title}</h2>
      <div className="settings-items">{children}</div>
    </div>
  );
}

function Item({ label, children }) {
  return (
    <div className="settings-item">
      {label && <label>{label}:</label>}
      {children}
    </div>
  );
}

export default Settings;
