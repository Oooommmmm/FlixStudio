import React, { useEffect } from "react";
import Signup from "./Signup";
import { useNavigate } from "react-router-dom";

export default function SignupPage({ isAuthenticated }) {
  const navigate = useNavigate();

  useEffect(() => {
    if (isAuthenticated) {
      navigate("/", { replace: true });
    }
  }, [isAuthenticated, navigate]);

  return (
    <Signup
      onSignupSuccess={() => {
        alert("Signup successful! Please log in.");
        navigate("/login", { replace: true });
      }}
    />
  );
}
