import React from "react";
import { useParams } from "react-router-dom";

export default function PlantaDetalhePage() {
  const { id } = useParams();

  return (
    <div className="card">
      <h2>Detalhe da Planta</h2>
      <p>ID da planta: <strong>{id}</strong></p>
    </div>
  );
}
