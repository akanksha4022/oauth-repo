import React from "react";
import { BrowserRouter, Routes, Route, Navigate, Link } from "react-router-dom";
import LoginPage from "./pages/LoginPage.jsx";
import SearchPage from "./pages/SearchPage.jsx";
import HistoryPage from "./pages/HistoryPage.jsx";
import AuthSuccess from "./pages/AuthSuccess.jsx"; // new page to finalize OAuth

function App() {
  const user = JSON.parse(localStorage.getItem("user")); // stored after OAuth login

  // Logout handler
  const handleLogout = () => {
    localStorage.removeItem("user");
    window.location.href = "/login";
  };

  return (
    <BrowserRouter>
      {/*  Navbar */}
      <nav className="bg-gray-800 text-white p-4 flex justify-center gap-8 shadow-md">
        {user ? (
          <>
            <Link
              to="/search"
              className="hover:text-blue-400 transition duration-200"
            >
               Search
            </Link>
            <Link
              to="/history"
              className="hover:text-blue-400 transition duration-200"
            >
               History
            </Link>
            <button
              onClick={handleLogout}
              className="hover:text-red-400 transition duration-200"
            >
               Logout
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

      {/*  Routes */}
      <Routes>
        {/* Default route */}
        <Route path="/" element={<LoginPage />} />

        {/* Public route */}
        <Route path="/login" element={<LoginPage />} />

        {/* OAuth finalization route */}
       <Route path="/auth-success" element={<AuthSuccess />} />


        {/* Protected routes */}
        <Route
          path="/search"
          element={user ? <SearchPage /> : <Navigate to="/login" replace />}
        />
        <Route
          path="/history"
          element={user ? <HistoryPage /> : <Navigate to="/login" replace />}
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
