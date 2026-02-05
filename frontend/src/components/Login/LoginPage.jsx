import React from "react";
import { useNavigate } from "react-router-dom";
import LoginUI from "../components/Login/LoginUI";

export default function LoginPage() {
  const navigate = useNavigate();

  const handleLogin = async () => {
    const usuario = document.getElementById("usuario").value;
    const senha = document.getElementById("senha").value;

    try {
      const response = await fetch("http://localhost:3000/auth/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ usuario, senha }),
      });

      if (!response.ok) {
        throw new Error("Login inválido");
      }

      const data = await response.json();
      localStorage.setItem("token", data.access_token);

      navigate("/dashboard");
    } catch {
      alert("Usuário ou senha inválidos");
    }
  };

  return <LoginUI onSubmit={handleLogin} />;
}
