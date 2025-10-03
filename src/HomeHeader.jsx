import React, { useState } from "react";
import { FaStar, FaShoppingCart, FaSun, FaMoon } from "react-icons/fa";
import "./HomeHeader.css";

const HomeHeader = () => {
  const [darkMode, setDarkMode] = useState(false);

  const toggleTheme = () => {
    setDarkMode(!darkMode);
    document.body.classList.toggle("dark-theme", !darkMode);
  };

  return (
    <div className="home-header">
      <div className="header-left">
        <FaStar className="icon" title="Bookmark" />
        <FaShoppingCart className="icon" title="Add to Cart" />
      </div>
      <div className="header-right">
        <button className="theme-btn" onClick={toggleTheme}>
          {darkMode ? <FaSun /> : <FaMoon />}
        </button>
      </div>
    </div>
  );
};

export default HomeHeader;
