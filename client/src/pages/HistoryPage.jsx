import React, { useEffect, useState } from "react";
import axios from "axios";

const HistoryPage = () => {
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");

  const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || "http://localhost:5000";

  useEffect(() => {
    const fetchHistory = async () => {
      try {
        const response = await axios.get(`${API_BASE_URL}/api/search/history/demoUser`);
        setHistory(response.data);
        if (response.data.length === 0) setMessage("No searches yet.");
      } catch (err) {
        console.error("History fetch error:", err);
        setMessage("Error loading history.");
      } finally {
        setLoading(false);
      }
    };
    fetchHistory();
  }, []);

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <h1 className="text-3xl font-bold mb-6 text-center text-gray-800">
        Search History
      </h1>

      {loading ? (
        <p className="text-center text-gray-500 animate-pulse">Loading...</p>
      ) : message ? (
        <p className="text-center text-gray-600">{message}</p>
      ) : (
        <div className="max-w-xl mx-auto bg-white shadow-md rounded-lg p-4">
          <ul className="divide-y divide-gray-200">
            {history.map((item) => (
              <li key={item._id} className="py-3 flex justify-between items-center">
                <span className="text-gray-800 font-medium">{item.term}</span>
                <span className="text-gray-400 text-sm">
                  {new Date(item.timestamp).toLocaleString()}
                </span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};

export default HistoryPage;
