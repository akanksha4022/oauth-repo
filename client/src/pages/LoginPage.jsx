import { useNavigate } from "react-router-dom";
import React, { useEffect, useState } from "react";
import axios from "axios";

const LoginPage = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // ✅ Check if user session exists
    axios
      .get("http://localhost:5000/auth/user", { withCredentials: true })
      .then((res) => {
        localStorage.setItem("user", JSON.stringify(res.data));
        navigate("/search");
      })
      .catch(() => {
        setLoading(false);
      });
  }, [navigate]);

  // ✅ Use proxy (no need to hardcode backend port in production)
  const handleGoogleLogin = () => {
    window.open("http://localhost:5000/auth/google", "_self");
  };

  const handleGithubLogin = () => {
    window.open("http://localhost:5000/auth/github", "_self");
  };

  if (loading) return <p className="text-center mt-20">Loading...</p>;

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-blue-100 to-purple-200">
      <h2 className="text-3xl font-bold mb-8 text-gray-800">
        Login to Image Search App
      </h2>

      <div className="flex flex-col gap-4">
        <button
          onClick={handleGoogleLogin}
          className="px-6 py-3 bg-red-500 text-white rounded-lg shadow hover:bg-red-600 transition"
        >
          Continue with Google
        </button>

        <button
          onClick={handleGithubLogin}
          className="px-6 py-3 bg-gray-800 text-white rounded-lg shadow hover:bg-gray-900 transition"
        >
          Continue with GitHub
        </button>
      </div>
    </div>
  );
};

export default LoginPage;
