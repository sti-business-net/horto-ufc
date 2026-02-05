import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import GaleriaFotos from "../components/GaleriaFotos";
import "../styles/futuristic.css";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:3000";

export default function Plantas() {
  const navigate = useNavigate();

  const [plantas, setPlantas] = useState([]);
  const [loading, setLoading] = useState(true);
  const [erro, setErro] = useState(null);

  async function carregarPlantas() {
    try {
      const res = await fetch(`${API_URL}/api/plantas`);
      if (!res.ok) {
        throw new Error(`Erro HTTP ${res.status}`);
      }

      const data = await res.json();
      setPlantas(data);
    } catch (err) {
      console.error(err);
      setErro("❌ Não foi possível carregar as plantas");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    carregarPlantas();
  }, []);

  async function excluirPlanta(id) {
    const ok = window.confirm("Deseja realmente excluir esta planta?");
    if (!ok) return;

    try {
      const res = await fetch(`${API_URL}/api/plantas/${id}`, {
        method: "DELETE"
      });

      if (!res.ok) {
        throw new Error("Erro ao excluir");
      }

      setPlantas(prev => prev.filter(p => p.id !== id));
    } catch (err) {
      alert("❌ Erro ao excluir planta");
      console.error(err);
    }
  }

  /* ESTADOS */
  if (loading) {
    return <p>🔄 Carregando plantas...</p>;
  }

  if (erro) {
    return <p style={{ color: "#ff7675" }}>{erro}</p>;
  }

  if (plantas.length === 0) {
    return <p>🌱 Nenhuma planta cadastrada</p>;
  }

  /* RENDER */
  return (
    <div>
      <h1>🌿 Plantas Medicinais</h1>

      {plantas.map(planta => (
        <div key={planta.id} className="card">
          <h3>{planta.nome_popular}</h3>

          {planta.nome_cientifico && (
            <p><em>{planta.nome_cientifico}</em></p>
          )}

          <p>{planta.uso_medicinal}</p>

          {/* Galeria de Fotos */}
          <GaleriaFotos plantaId={planta.id} />

          {/* Ações */}
          <div style={{ marginTop: 14, display: "flex", gap: 10 }}>
            <button
              className="secondary"
              onClick={() => navigate(`/editar/${planta.id}`)}
            >
              ✏️ Editar
            </button>

            <button
              className="danger"
              onClick={() => excluirPlanta(planta.id)}
            >
              🗑 Excluir
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}
