import React, { useState, useEffect } from "react";

import { Link } from "react-router-dom";
import "../styles/futuristic.css";

export default function Navbar() {
  return (
    <nav className="navbar">
      <div className="nav-title">🌿 Horto Digital</div>

      <div className="nav-actions">
        <Link to="/">Plantas</Link>
        <Link to="/cadastrar">Cadastrar</Link>
      </div>
    </nav>
  );
}
