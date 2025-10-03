import React, { useEffect, useState } from "react";
import "./Shelf.css";
import { FaBookmark, FaCalendarAlt, FaClock, FaEnvelope } from "react-icons/fa";

const Shelf = () => {
  const [animate, setAnimate] = useState(false);

  useEffect(() => {
    // Trigger animation on component mount
    const timer = setTimeout(() => setAnimate(true), 100);
    return () => clearTimeout(timer); // Clean up on unmount
  }, []);

  return (
    <div className="shelf-wrapper">
      <div className="shelf-grid">
        {/* Left Column */}
        <div className="shelf-column1">
          <div className={`shelf-box ${animate ? "animate-in delay-1" : ""}`}>
            <FaBookmark className="shelf-icon" />
            <div>
              <h3>Loans</h3>
              <p>No active loans</p>
            </div>
          </div>

          <div className={`shelf-box ${animate ? "animate-in delay-2" : ""}`}>
            <FaCalendarAlt className="shelf-icon" />
            <div>
              <h3>Holds</h3>
              <p>No current holds</p>
            </div>
          </div>
        </div>

        {/* Logo Centerpiece */}
        <img id="logo" src="./logo.png" alt="Logo" />

        {/* Right Column */}
        <div className="shelf-column2">
          <div className={`shelf-box ${animate ? "animate-in delay-3" : ""}`}>
            <FaClock className="shelf-icon" />
            <div>
              <h3>Timeline</h3>
              <p>Your activity will appear here.</p>
            </div>
          </div>

          <div className={`shelf-box ${animate ? "animate-in delay-4" : ""}`}>
            <FaEnvelope className="shelf-icon" />
            <div>
              <h3>Notices</h3>
              <p>No new notices</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Shelf;
