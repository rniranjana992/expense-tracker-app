import React, { useState, useEffect } from "react";
import Navbar from "../../components/Navbar/Navbar.jsx";
import "./Goals.css";

function Goals() {
  const [goals, setGoals] = useState([]);
  const [newGoalTitle, setNewGoalTitle] = useState("");
  const [newGoalProgress, setNewGoalProgress] = useState(0);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editIndex, setEditIndex] = useState(null);
  const [editTitle, setEditTitle] = useState("");
  const [editProgress, setEditProgress] = useState(0);

  useEffect(() => {
    const storedGoals = JSON.parse(localStorage.getItem("goals")) || [];
    setGoals(storedGoals);
  }, []);

  useEffect(() => {
    localStorage.setItem("goals", JSON.stringify(goals));
  }, [goals]);

  const addGoal = (e) => {
    e.preventDefault();
    if (!newGoalTitle.trim()) return alert("Enter a goal title");
    if (newGoalProgress < 0 || newGoalProgress > 100)
      return alert("Progress must be 0-100%");
    setGoals([...goals, { title: newGoalTitle, progress: newGoalProgress }]);
    setNewGoalTitle("");
    setNewGoalProgress(0);
  };

  const deleteGoal = (index) =>
    setGoals(goals.filter((_, idx) => idx !== index));

  const openEditModal = (idx) => {
    setEditIndex(idx);
    setEditTitle(goals[idx].title);
    setEditProgress(goals[idx].progress);
    setIsModalOpen(true);
  };

  const saveEdit = () => {
    if (!editTitle.trim()) return alert("Title required");
    if (editProgress < 0 || editProgress > 100)
      return alert("Progress must be 0-100%");
    const updatedGoals = [...goals];
    updatedGoals[editIndex] = { title: editTitle, progress: editProgress };
    setGoals(updatedGoals);
    setIsModalOpen(false);
  };

  return (
    <div className="goals-page">
      <Navbar />

      <div className="page-container">
        <header className="goals-header">
          <h1>My Goals</h1>
          <p>Track your progress, stay motivated, and achieve your targets.</p>
        </header>

        {/* Add Goal Form */}
        <div className="form-card">
          <form className="form-container" onSubmit={addGoal}>
            <input
              type="text"
              placeholder="Goal Title"
              value={newGoalTitle}
              onChange={(e) => setNewGoalTitle(e.target.value)}
              required
            />
            <input
              type="number"
              placeholder="Progress (%)"
              value={newGoalProgress}
              onChange={(e) => setNewGoalProgress(Number(e.target.value))}
              min="0"
              max="100"
              required
            />
            <button type="submit" className="primary-btn">
              Add Goal
            </button>
          </form>
        </div>

        {/* Goals List */}
        <div className="goals-grid">
          {goals.length === 0 && <p className="no-goals">No goals yet!</p>}

          {goals.map((goal, idx) => (
            <div className="goal-card" key={idx}>
              {goal.progress === 100 && (
                <div className="completed-banner">Completed 🎉</div>
              )}
              <h3 className="goal-title">{goal.title}</h3>

              <div className="progress-bar">
                <div
                  className="progress-fill"
                  style={{
                    width: `${goal.progress}%`,
                    background: `linear-gradient(90deg, #3b82f6, #60a5fa)`,
                  }}
                >
                  {goal.progress}%
                </div>
              </div>

              <div className="goal-actions">
                <button
                  className="edit-btn"
                  onClick={() => openEditModal(idx)}
                >
                  Edit
                </button>
                <button
                  className="delete-btn"
                  onClick={() => deleteGoal(idx)}
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Edit Modal */}
      {isModalOpen && (
        <div className="modal-overlay">
          <div className="modal form-card">
            <h2>Edit Goal</h2>
            <input
              type="text"
              value={editTitle}
              onChange={(e) => setEditTitle(e.target.value)}
              required
            />
            <input
              type="number"
              value={editProgress}
              onChange={(e) => setEditProgress(Number(e.target.value))}
              min="0"
              max="100"
              required
            />
            <div className="modal-actions">
              <button className="primary-btn" onClick={saveEdit}>
                Save
              </button>
              <button
                className="cancel-btn"
                onClick={() => setIsModalOpen(false)}
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Goals;
