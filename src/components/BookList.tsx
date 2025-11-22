import React, { useState } from "react";
import BookItem from "./BookItem";
import type { Book } from "../types/book";
import "./BookList.css";
import { INITIAL_BOOKS } from "../utils/utils";

const BookList: React.FC = () => {
  const [books, setBooks] = useState<Book[]>(INITIAL_BOOKS);
  const [nextId, setNextId] = useState<number>(INITIAL_BOOKS.length + 1);

  const handleAddBook = (): void => {
    const newBook: Book = {
      id: nextId,
      title: `New Book ${nextId}`,
      description:
        "This is a newly added book. You can customize this description.",
      imageUrl: null,
    };
    setBooks((prevBooks) => [...prevBooks, newBook]);
    setNextId((prev) => prev + 1);
  };

  return (
    <div className="book-list">
      <div className="book-list-header">
        <h2>Books ({books.length})</h2>
        <button
          type="button"
          className="book-list-add-button"
          onClick={handleAddBook}
          aria-label="Add a new book to the list"
        >
          Add New Book
        </button>
      </div>
      <ul className="book-list-items" role="list">
        {books.map((book) => (
          <li key={book.id} className="book-list-item">
            <BookItem
              title={book.title}
              description={book.description}
              imageUrl={book.imageUrl}
            />
          </li>
        ))}
      </ul>
    </div>
  );
};

export default BookList;
