function BookCard({ book, onEdit, onDelete }) {
  return (
    <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100 hover:shadow-2xl hover:-translate-y-1 transition-all duration-300">

      <div className="flex justify-between items-start mb-4">
        <h2 className="text-2xl font-bold text-gray-800">
          {book.title}
        </h2>

        <span
          className={`px-3 py-1 text-xs font-semibold rounded-full ${
            book.status === "Read"
              ? "bg-green-100 text-green-700"
              : "bg-red-100 text-red-700"
          }`}
        >
          {book.status}
        </span>
      </div>

      <p className="text-gray-600 mb-2">
        <span className="font-semibold text-gray-800">
          Author:
        </span>{" "}
        {book.author}
      </p>

      <p className="text-gray-600 mb-2">
        <span className="font-semibold text-gray-800">
          Genre:
        </span>{" "}
        <span className="bg-blue-100 text-blue-700 px-2 py-1 rounded-lg text-sm">
          {book.genre}
        </span>
      </p>

      <p className="text-yellow-500 font-semibold mb-3">
        ⭐ {book.rating}/5
      </p>

      <p className="text-gray-500 text-sm leading-relaxed mb-5">
        {book.description}
      </p>

      <div className="flex gap-3">
        <button
          onClick={() => onEdit(book)}
          className="flex-1 bg-yellow-500 text-white py-2 rounded-lg hover:bg-yellow-600 transition"
        >
          Edit
        </button>

        <button
          onClick={() => onDelete(book.id)}
          className="flex-1 bg-red-500 text-white py-2 rounded-lg hover:bg-red-600 transition"
        >
          Delete
        </button>
      </div>
    </div>
  );
}

export default BookCard;