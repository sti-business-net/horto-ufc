import React, { useEffect, useState } from "react";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:3000";

export default function GaleriaFotos({ plantaId }) {
  const [fotos, setFotos] = useState([]);
  const [loading, setLoading] = useState(true);

  async function carregarFotos() {
    try {
      const res = await fetch(`${API_URL}/api/plantas/${plantaId}/fotos`);
      if (!res.ok) throw new Error("Erro ao buscar fotos");
      const data = await res.json();
      setFotos(data);
    } catch (err) {
      console.error("Erro ao carregar fotos:", err);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    carregarFotos();
  }, [plantaId]);

  async function excluirFoto(fotoId) {
    const ok = window.confirm("Excluir esta foto?");
    if (!ok) return;

    try {
      const res = await fetch(`${API_URL}/api/plantas/fotos/${fotoId}`, {
        method: "DELETE"
      });

      if (!res.ok) throw new Error("Erro ao excluir foto");

      setFotos(prev => prev.filter(f => f.id !== fotoId));
    } catch (err) {
      alert("❌ Erro ao excluir foto");
      console.error(err);
    }
  }

  if (loading) return <p>📸 Carregando fotos...</p>;
  if (fotos.length === 0) return <p>📷 Nenhuma foto cadastrada</p>;

  return (
    <div style={grid}>
      {fotos.map(foto => (
        <div key={foto.id} style={item}>
          <img
            src={`${API_URL}/uploads/${foto.arquivo}`}
            alt="Foto da planta"
            style={img}
          />

          <button
            onClick={() => excluirFoto(foto.id)}
            style={btn}
            title="Excluir foto"
          >
            ✖
          </button>
        </div>
      ))}
    </div>
  );
}

const grid = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fill, minmax(120px, 1fr))",
  gap: 12,
  marginTop: 10
};

const item = {
  position: "relative"
};

const img = {
  width: "100%",
  height: 120,
  objectFit: "cover",
  borderRadius: 6,
  border: "1px solid #ccc"
};

const btn = {
  position: "absolute",
  top: 5,
  right: 5,
  width: 22,
  height: 22,
  borderRadius: "50%",
  border: "none",
  background: "rgba(0,0,0,0.6)",
  color: "#fff",
  cursor: "pointer"
};
