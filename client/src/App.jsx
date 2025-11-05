import React from "react";
import { BrowserRouter, Routes, Route, Navigate, Link } from "react-router-dom";
import LoginPage from "./pages/LoginPage.jsx";
import SearchPage from "./pages/SearchPage.jsx";
import HistoryPage from "./pages/HistoryPage.jsx";
import AuthSuccess from "./pages/AuthSuccess.jsx";
import axios from "axios";

function App() {
  const user = JSON.parse(localStorage.getItem("user"));

  // ✅ Logout handler
  const handleLogout = async () => {
    try {
      await axios.get("http://localhost:5000/auth/logout", { withCredentials: true });
    } catch (err) {
      console.error("Logout error:", err);
    }
    localStorage.removeItem("user");
    window.location.href = "/login";
  };

  return (
    <BrowserRouter>
      {/* 🧭 Navbar */}
      <nav className="bg-gray-800 text-white p-4 flex justify-center gap-8 shadow-md">
        {user ? (
          <>
            <Link
              to="/search"
              className="hover:text-blue-400 transition duration-200"
            >
              🔍 Search
            </Link>
            <Link
              to="/history"
              className="hover:text-blue-400 transition duration-200"
            >
              🕒 History
            </Link>
            <button
              onClick={handleLogout}
              className="hover:text-red-400 transition duration-200"
            >
              🚪 Logout
            </button>
          </>
        ) : (
          <Link
            to="/login"
            className="hover:text-blue-400 transition duration-200"
          >
            HOME
          </Link>
        )}
      </nav>

      {/* 🛤️ Routes */}
      <Routes>
  <Route
    path="/"
    element={user ? <Navigate to="/search" /> : <Navigate to="/login" />}
  />

  {/* Public route */}
  <Route path="/login" element={<LoginPage />} />

  {/* Protected routes */}
  <Route
    path="/search"
    element={user ? <SearchPage /> : <Navigate to="/login" />}
  />
  <Route
    path="/history"
    element={user ? <HistoryPage /> : <Navigate to="/login" />}
  />
</Routes>
    </BrowserRouter>
  );
}

export default App;
