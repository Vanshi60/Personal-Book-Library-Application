function Navbar({ searchQuery, setSearchQuery }) {
  return (
    <nav className="bg-gradient-to-r from-indigo-600 to-purple-600 shadow-lg">
      <div className="max-w-7xl mx-auto px-6 py-5 flex flex-col md:flex-row items-center justify-between gap-4">
        <h1 className="text-4xl font-bold text-white">
          📚 Personal Book Library
        </h1>

        <input
          type="text"
          placeholder="Search by title or author..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full md:w-96 px-4 py-3 rounded-xl border-none outline-none shadow-md text-gray-700"
        />
      </div>
    </nav>
  );
}

export default Navbar;