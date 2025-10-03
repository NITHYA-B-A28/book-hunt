import React from "react";
import { useParams, Link } from "react-router-dom";
import "./Shelf.css";

const BookStatus = () => {
  const { section } = useParams();

  // Dummy books
  const dummyBooks = [
    {
      id: 1,
      title: "The Great Gatsby",
      author: "F. Scott Fitzgerald",
      cover: "https://covers.openlibrary.org/b/id/8226191-L.jpg",
      status: "Due in 7 days",
      description:
        "A classic novel set in the Jazz Age, exploring themes of wealth, love, and the American Dream.",
    },
    {
      id: 2,
      title: "To Kill a Mockingbird",
      author: "Harper Lee",
      cover: "https://covers.openlibrary.org/b/id/9876404-L.jpg",
      status: "On Hold",
      description:
        "A timeless story about racial injustice and childhood innocence in the Deep South.",
    },
  ];

  const renderBooks = () => (
    <div className="book-list">
      {dummyBooks.map((book) => (
        <Link
          key={book.id}
          to={`/shelf/${section}/${book.id}`}
          className="book-card"
        >
          <img src={book.cover} alt={book.title} className="book-cover" />
          <div className="book-info">
            <h3>{book.title}</h3>
            <p>{book.author}</p>
            <span className="book-status">{book.status}</span>
          </div>
        </Link>
      ))}
    </div>
  );

  return (
    <div className="status-container">
      <h2 className="status-title">
        {section.charAt(0).toUpperCase() + section.slice(1)}
      </h2>

      {section === "loans" || section === "holds" ? (
        renderBooks()
      ) : (
        <p>No {section} available yet.</p>
      )}
    </div>
  );
};

export default BookStatus;
