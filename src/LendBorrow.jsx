import React, { useState } from "react";
import "./LendBorrow.css";

const LendBorrow = () => {
  const [choice, setChoice] = useState(null); // null | "lend" | "borrow"
  const [showToast, setShowToast] = useState(false);
  const [books, setBooks] = useState([]); // store lent books

  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    title: "",
    condition: "",
    Location: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const newBook = {
      id: Date.now(),
      title: formData.title,
      condition: formData.condition,
      owner: formData.name,
      Location: formData.Location, // ✅ fixed
    };

    setBooks((prev) => [...prev, newBook]);

    setShowToast(true);

    setFormData({
      name: "",
      phone: "",
      email: "",
      title: "",
      condition: "",
      Location: "",
    });

    setTimeout(() => {
      setShowToast(false);
      setChoice(null);
    }, 3000);
  };

  return (
    <div className="lendborrow-wrapper">
      {!choice ? (
        <div className="choice-screen">
          <h2 className="lendborrow-title">📚 Do you want to lend or borrow?</h2>
          <div className="choice-container">
            <div className="choice-box" onClick={() => setChoice("lend")}>
              Lend
            </div>
            <div className="choice-box" onClick={() => setChoice("borrow")}>
              Borrow
            </div>
          </div>
        </div>
      ) : choice === "lend" ? (
        <div className="form-screen">
          <h2 className="lendborrow-title">✨ Lend Your Book ✨</h2>

          <form className="lend-form" onSubmit={handleSubmit}>
            <label>
              Name
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Enter your name"
                required
              />
            </label>
            <label>
              Phone Number
              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                placeholder="Enter phone number"
                required
              />
            </label>
            <label>
              Email
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Enter email"
                required
              />
            </label>
            <label>
              Book Title
              <input
                type="text"
                name="title"
                value={formData.title}
                onChange={handleChange}
                placeholder="Enter book title"
                required
              />
            </label>
            <label>
              Location
              <input
                type="text"
                name="Location"
                value={formData.Location}
                onChange={handleChange}
                placeholder="Enter your location"
                required
              />
            </label>
            <label>
              Book Condition
              <select
                name="condition"
                value={formData.condition}
                onChange={handleChange}
                required
              >
                <option value="">Select condition</option>
                <option value="new">New</option>
                <option value="good">Good</option>
                <option value="used">Used</option>
              </select>
            </label>
            <label>
              Upload Book Photos
              <input type="file" accept="image/*" multiple />
            </label>
            <label>
              Purchase Receipt (optional)
              <input type="file" accept="image/*" />
            </label>
            <button type="submit" className="submit-btn">
              Submit
            </button>
            <button
              type="button"
              className="go-back-btn"
              onClick={() => setChoice(null)}
            >
              Go Back
            </button>
          </form>
        </div>
      ) : (
        <div className="form-screen">
          <h2 className="lendborrow-title">📖 Borrow a Book</h2>

          {books.length === 0 ? (
            <p>No books available yet. Be the first to lend one! 😊</p>
          ) : (
            <div className="borrow-grid">
              {books.map((book) => (
                <div key={book.id} className="borrow-card">
                  <div className="book-icon">📘</div>
                  <h3>{book.title}</h3>
                  <p>Condition: {book.condition}</p>
                  <p>Location: {book.Location}</p>
                  <span className="owner">Lender: {book.owner}</span>
                </div>
              ))}
            </div>
          )}

          <button className="go-back-btn" onClick={() => setChoice(null)}>
            Go Back
          </button>
        </div>
      )}

      {showToast && (
        <div className="toast">Your book has been added successfully! </div>
      )}
    </div>
  );
};

export default LendBorrow;
