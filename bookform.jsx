import { useState, useEffect } from "react";

const initialState = {
  title: "",
  author: "",
  genre: "",
  rating: "",
  status: "Unread",
  description: "",
};

function BookForm({ addBook, updateBook, editingBook }) {
  const [formData, setFormData] = useState(initialState);

  useEffect(() => {
    if (editingBook) {
      setFormData(editingBook);
    } else {
      setFormData(initialState);
    }
  }, [editingBook]);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.title || !formData.author) {
      alert("Please fill Title and Author");
      return;
    }

    if (editingBook) {
      updateBook(formData);
    } else {
      addBook({
        ...formData,
        id: Date.now(),
      });
    }

    setFormData(initialState);
  };

  return (
    <div className="bg-white rounded-3xl shadow-xl p-8">
      <h2 className="text-3xl font-bold text-center text-gray-800 mb-6">
        {editingBook ? "✏️ Update Book" : "➕ Add New Book"}
      </h2>

      <form onSubmit={handleSubmit}>
        <div className="grid md:grid-cols-2 gap-4">

          <input
            type="text"
            name="title"
            placeholder="Book Title"
            value={formData.title}
            onChange={handleChange}
            className="border border-gray-300 p-3 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none"
          />

          <input
            type="text"
            name="author"
            placeholder="Author"
            value={formData.author}
            onChange={handleChange}
            className="border border-gray-300 p-3 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none"
          />

          <input
            type="text"
            name="genre"
            placeholder="Genre"
            value={formData.genre}
            onChange={handleChange}
            className="border border-gray-300 p-3 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none"
          />

          <input
            type="number"
            min="1"
            max="5"
            name="rating"
            placeholder="Rating (1-5)"
            value={formData.rating}
            onChange={handleChange}
            className="border border-gray-300 p-3 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none"
          />

          <select
            name="status"
            value={formData.status}
            onChange={handleChange}
            className="border border-gray-300 p-3 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none"
          >
            <option>Read</option>
            <option>Unread</option>
          </select>
        </div>

        <textarea
          name="description"
          rows="4"
          placeholder="Book Description"
          value={formData.description}
          onChange={handleChange}
          className="w-full mt-4 border border-gray-300 p-3 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none"
        />

        <button
          type="submit"
          className="w-full mt-5 bg-gradient-to-r from-indigo-600 to-purple-600 text-white py-3 rounded-xl font-semibold hover:opacity-90 transition"
        >
          {editingBook ? "Update Book" : "Add Book"}
        </button>
      </form>
    </div>
  );
}

export default BookForm;