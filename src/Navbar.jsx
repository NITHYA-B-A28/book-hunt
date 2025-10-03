import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { FaSearch, FaBook, FaUser } from "react-icons/fa";
import { MdMenuBook } from "react-icons/md";
import "./Nav.css";

const Navbar = ({ user }) => {
  const location = useLocation();
  const [searchQuery, setSearchQuery] = useState("");

  const handleSearch = (e) => {
    e.preventDefault();
    console.log("Searching for:", searchQuery); // replace with navigation or API call
  };

  // ✅ Only show search bar on home ("/") and discover ("/discover")
  const showSearchBar =
    location.pathname === "/" || location.pathname === "/discover";

  return (
    <div className="navbar-container">
      {/* Top navbar: Search Bar only */}
      {showSearchBar && (
        <div className="navbar-top">
          <form className="search-bar" onSubmit={handleSearch}>
            <input
              type="text"
              placeholder="Search books..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            <button type="submit">
              <FaSearch />
            </button>
          </form>
        </div>
      )}

      {/* Bottom navbar: main navigation links */}
      <div className="navbar-bottom">
        <Link
          to="/"
          className={`nav-item ${location.pathname === "/" ? "active" : ""}`}
        >
          <FaSearch size={22} />
          <span>Discover</span>
        </Link>

        <Link
          to="/shelf"
          className={`nav-item ${
            location.pathname === "/shelf" ? "active" : ""
          }`}
        >
          <MdMenuBook size={22} />
          <span>Shelf</span>
        </Link>

        <Link
          to="/lendborrow"
          className={`nav-item ${
            location.pathname === "/lendborrow" ? "active" : ""
          }`}
        >
          <FaBook size={22} />
          <span>Lend/Borrow</span>
        </Link>

        <Link
          to="/login"
          className={`nav-item ${
            location.pathname === "/login" ? "active" : ""
          }`}
        >
          <FaUser size={22} />
          <span>{user ? user : "Login"}</span>
        </Link>
      </div>
    </div>
  );
};

export default Navbar;
