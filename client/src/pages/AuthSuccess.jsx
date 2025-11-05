// src/pages/AuthSuccess.jsx
import React, { useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export default function AuthSuccess() {
  const navigate = useNavigate();

  useEffect(() => {
    // ✅ Call backend, not frontend
    axios
      .get("http://localhost:5000/auth/user", { withCredentials: true })
      .then((res) => {
        localStorage.setItem("user", JSON.stringify(res.data));
        navigate("/search", { replace: true });
      })
      .catch(() => {
        navigate("/login", { replace: true });
      });
  }, [navigate]);

  return <p className="text-center mt-20">Finalizing login…</p>;
}
