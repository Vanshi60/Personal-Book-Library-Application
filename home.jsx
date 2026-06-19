import { useState } from "react";
import Navbar from "../components/navbar";
import BookForm from "../components/bookform";
import BookCard from "../components/bookcard";

function Home() {
  const [books, setBooks] = useState([
    {
      id: 1,
      title: "Atomic Habits",
      author: "James Clear",
      genre: "Self Help",
      rating: 5,
      status: "Read",
      description:
        "A practical guide to building good habits and breaking bad ones.",
    },
  ]);

  const [searchQuery, setSearchQuery] = useState("");
  const [editingBook, setEditingBook] = useState(null);

  const addBook = (book) => {
    setBooks([...books, book]);
  };

  const updateBook = (updatedBook) => {
    setBooks(
      books.map((book) =>
        book.id === updatedBook.id ? updatedBook : book
      )
    );
    setEditingBook(null);
  };

  const deleteBook = (id) => {
    setBooks(books.filter((book) => book.id !== id));
  };

  const filteredBooks = books.filter(
    (book) =>
      book.title
        .toLowerCase()
        .includes(searchQuery.toLowerCase()) ||
      book.author
        .toLowerCase()
        .includes(searchQuery.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-purple-100">
      <Navbar
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
      />

      <div className="max-w-7xl mx-auto px-6 py-8">

        <BookForm
          addBook={addBook}
          updateBook={updateBook}
          editingBook={editingBook}
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-10">
          {filteredBooks.map((book) => (
            <BookCard
              key={book.id}
              book={book}
              onEdit={setEditingBook}
              onDelete={deleteBook}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

export default Home;