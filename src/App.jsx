import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import Navbar from "./Navbar";
import Home from "./Home";
import Shelf from "./Shelf";
import LendBorrow from "./LendBorrow";
import Login from "./Login";
import BookStatus from "./BookStatus";
import BookDetail from "./BookDetail";
import "./App.css";

function App() {
  const [user, setUser] = useState(null);

  return (
    <Router>
      <div className="app-container">
        <Navbar user={user} />

        <Routes>
          {/* ✅ Landing Page */}
          <Route path="/" element={<Home />} />

          {/* ✅ Shelf Pages */}
          <Route path="/shelf" element={<Shelf />} />
          <Route path="/shelf/:section" element={<BookStatus />} />
          <Route path="/shelf/:section/:bookId" element={<BookDetail />} />

          {/* ✅ Protected Route for Lend & Borrow */}
          <Route
            path="/lendborrow"
            element={user ? <LendBorrow user={user} /> : <Navigate to="/login" replace />}
          />

          {/* ✅ Login */}
          <Route path="/login" element={<Login setUser={setUser} />} />

          {/* ✅ Catch-all route → Redirect to Home */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
