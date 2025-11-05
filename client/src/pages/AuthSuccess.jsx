// src/pages/AuthSuccess.jsx
import React, { useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export default function AuthSuccess() {
  const navigate = useNavigate();

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const res = await axios.get("http://localhost:5000/auth/user", {
          withCredentials: true,
        });
        localStorage.setItem("user", JSON.stringify(res.data));
        navigate("/search", { replace: true });
      } catch (err) {
        console.error("❌ Error fetching user:", err);
        navigate("/login", { replace: true });
      }
    };
    fetchUser();
  }, [navigate]);

  return <p className="text-center mt-20">Finalizing login…</p>;
}
