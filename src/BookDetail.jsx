import React from "react";
import { useParams, useNavigate } from "react-router-dom";
import "./Shelf.css";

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

const BookDetail = () => {
  const { bookId } = useParams();
  const navigate = useNavigate();

  const book = dummyBooks.find((b) => b.id === parseInt(bookId));

  if (!book) {
    return <p>Book not found.</p>;
  }

  return (
    <div className="book-detail">
      <img src={book.cover} alt={book.title} height={40} width={40} className="detail-cover" />
      <h2>{book.title}</h2>
      <h4>by {book.author}</h4>
      <p className="detail-status">{book.status}</p>
      <p className="detail-desc">{book.description}</p>

      <div className="detail-actions">
        {book.status.includes("Due") ? (
          <button className="btn return">Return Book</button>
        ) : (
          <button className="btn cancel">Cancel Hold</button>
        )}
        <button className="btn back" onClick={() => navigate(-1)}>
          Back
        </button>
      </div>
    </div>
  );
};

export default BookDetail;
