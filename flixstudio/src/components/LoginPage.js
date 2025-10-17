import React, { useEffect } from "react";
import Login from "./Login";
import { useNavigate } from "react-router-dom";

export default function LoginPage({ onSuccess, isAuthenticated }) {
  const navigate = useNavigate();

  useEffect(() => {
    if (isAuthenticated) {
      navigate("/", { replace: true });
    }
  }, [isAuthenticated, navigate]);

  const handleSuccess = (name, token) => {
    onSuccess(name, token); // Pass both name and token
    navigate("/", { replace: true });
  };

  return <Login onLoginSuccess={handleSuccess} />;
}
