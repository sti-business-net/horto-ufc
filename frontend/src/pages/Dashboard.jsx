import React, { useEffect, useState } from "react";
import { api } from "../services/api";

export default function Dashboard() {
  const [plantas, setPlantas] = useState([]);

  useEffect(() => {
    api.get("/plantas")
      .then(res => setPlantas(res.data))
      .catch(() => setPlantas([]));
  }, []);

  return (
    <div className="container">
      <h1>🌿 Horto Digital</h1>

      {plantas.map(p => (
        <div className="card" key={p.id}>
          <strong>{p.nome_popular}</strong>
          <p>{p.nome_cientifico}</p>
          <small>{p.uso_medicinal}</small>
        </div>
      ))}
    </div>
  );
}
