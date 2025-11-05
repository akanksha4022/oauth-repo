import React, { useState, useEffect } from "react";
import axios from "axios";

const SearchPage = () => {
  const [term, setTerm] = useState("");
  const [images, setImages] = useState([]);
  const [selected, setSelected] = useState([]);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [topSearches, setTopSearches] = useState([]); // 🔹 top searches

  // 🔹 Fetch top searches on mount
  useEffect(() => {
    axios
      .get("http://localhost:5000/api/top-searches")
      .then((res) => setTopSearches(res.data))
      .catch((err) => console.error("Failed to fetch top searches", err));
  }, []);

  const handleSearch = async (e) => {
    e.preventDefault();
    if (!term.trim()) return;

    try {
      setLoading(true);
      setMessage("");

      const response = await axios.post("http://localhost:5000/api/search", {
        term,
        userId: "demoUser",
      });

      setImages(response.data.results);
      setMessage(
        `You searched for "${response.data.term}" — ${response.data.results.length} results.`
      );
      setSelected([]);
    } catch (err) {
      console.error(err);
      setMessage("Error fetching images.");
    } finally {
      setLoading(false);
    }
  };

  const toggleSelect = (id) => {
    setSelected((prev) =>
      prev.includes(id) ? prev.filter((img) => img !== id) : [...prev, id]
    );
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      {/* 🔹 Top Searches Banner */}
      {topSearches.length > 0 && (
        <div className="mb-6 flex justify-center gap-4 flex-wrap">
          {topSearches.map((item) => (
            <span
              key={item._id}
              className="bg-yellow-100 text-yellow-800 px-3 py-1 rounded-full text-sm font-semibold"
            >
              {item._id} ({item.count})
            </span>
          ))}
        </div>
      )}

      <h1 className="text-3xl font-bold mb-6 text-center text-gray-800">
        Image Search
      </h1>

      {/* Search Bar */}
      <form onSubmit={handleSearch} className="flex justify-center gap-3 mb-6">
        <input
          type="text"
          value={term}
          onChange={(e) => setTerm(e.target.value)}
          placeholder="Search images..."
          className="border border-gray-300 rounded-lg px-4 py-2 w-1/2 focus:outline-none focus:ring-2 focus:ring-blue-400"
        />
        <button
          type="submit"
          className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition"
        >
          Search
        </button>
      </form>

      {/* Status Message */}
      {message && <p className="text-center text-gray-600 mb-4">{message}</p>}

      {/* Multi-select Counter */}
      {selected.length > 0 && (
        <div className="text-center font-semibold text-blue-600 mb-4">
          Selected: {selected.length} images
        </div>
      )}

      {/* Loading */}
      {loading && <p className="text-center text-gray-500">Loading...</p>}

      {/* Image Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
        {images.map((img) => (
          <div
            key={img.id}
            className="relative group cursor-pointer"
            onClick={() => toggleSelect(img.id)}
          >
            <img
              src={img.url}
              alt={img.description}
              className={`w-full h-48 object-cover rounded-lg shadow ${
                selected.includes(img.id)
                  ? "ring-4 ring-blue-500"
                  : "hover:opacity-90"
              }`}
            />
            <input
              type="checkbox"
              checked={selected.includes(img.id)}
              readOnly
              className="absolute top-2 right-2 w-5 h-5 accent-blue-500"
            />
          </div>
        ))}
      </div>
    </div>
  );
};

export default SearchPage;
