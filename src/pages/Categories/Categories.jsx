import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { FaPlus, FaTrash } from "react-icons/fa";
import Navbar from "../../components/Navbar/Navbar.jsx";
import "./Categories.css";

function Categories() {
  const defaultCategories = [
    { name: "Food" },
    { name: "Transport" },
    { name: "Entertainment" },
    { name: "Shopping" },
    { name: "Health" },
    { name: "Utilities" },
  ];

  const [categories, setCategories] = useState([]);
  const [newCategory, setNewCategory] = useState("");
  const navigate = useNavigate();

  // Load categories from localStorage
  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem("categories"));
    if (stored?.length) {
      setCategories(stored);
    } else {
      setCategories(defaultCategories);
      localStorage.setItem("categories", JSON.stringify(defaultCategories));
    }
  }, []);

  // Save categories whenever updated
  useEffect(() => {
    localStorage.setItem("categories", JSON.stringify(categories));
  }, [categories]);

  const handleAddCategory = (e) => {
    e.preventDefault();
    if (!newCategory.trim()) return;
    if (categories.some(c => c.name.toLowerCase() === newCategory.toLowerCase())) {
      alert("Category already exists!");
      return;
    }
    setCategories([...categories, { name: newCategory }]);
    setNewCategory("");
  };

  const handleDeleteCategory = (name) => {
    const filtered = categories.filter(c => c.name !== name);
    setCategories(filtered);
  };

  return (
    <>
      <Navbar />
      <div className="categories-page">
        <div className="categories-card">
          <h1>Expense Categories</h1>

          <form className="add-category-form" onSubmit={handleAddCategory}>
            <input
              type="text"
              placeholder="New category..."
              value={newCategory}
              onChange={e => setNewCategory(e.target.value)}
            />
            <button type="submit" className="add-btn">
              <FaPlus /> Add
            </button>
          </form>

          <div className="categories-grid">
            {categories.map((cat, index) => (
              <div
                className="category-card"
                key={index}
                onClick={() => navigate(`/category/${cat.name}`)}
              >
                <h3>{cat.name}</h3>
                <FaTrash
                  className="delete-icon"
                  onClick={e => {
                    e.stopPropagation(); // prevent navigating when deleting
                    handleDeleteCategory(cat.name);
                  }}
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}

export default Categories;
