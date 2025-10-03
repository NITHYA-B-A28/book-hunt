import React from "react";
import "./Bookshelf.css";

// Sample books (replace with props or backend later)
const books = [
  { id: 1, title: "Atomic Habits", cover: "/assets/book1.jpg" },
  { id: 2, title: "The Alchemist", cover: "/assets/book2.jpg" },
  { id: 3, title: "Clean Code", cover: "/assets/book3.jpg" },
  { id: 4, title: "Rich Dad Poor Dad", cover: "/assets/book4.jpg" },
];

const Bookshelf = () => {
  return (
    <div className="bookshelf">
      <h2 className="shelf-title">📚 Explore the Shelf</h2>
      <div className="book-grid">
        {books.map((book) => (
          <div key={book.id} className="book">
            <div className="book-inner">
              <div className="book-front">
                <img src={book.cover} alt={book.title} />
              </div>
              <div className="book-back">
                <h3>{book.title}</h3>
                <p>Click to view more details</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Bookshelf;
