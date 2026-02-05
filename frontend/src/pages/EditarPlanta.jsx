import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";

import GaleriaFotos from "../components/GaleriaFotos";
import UploadFotos from "../components/UploadFotos";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:3000";

export default function EditarPlanta() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    nome_popular: "",
    nome_cientifico: "",
    uso_medicinal: ""
  });

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function carregar() {
      try {
        const res = await fetch(`${API_URL}/api/plantas`);
        const data = await res.json();

        const planta = data.find(p => p.id === Number(id));
        if (!planta) {
          alert("Planta não encontrada");
          navigate("/");
          return;
        }

        setForm({
          nome_popular: planta.nome_popular,
          nome_cientifico: planta.nome_cientifico || "",
          uso_medicinal: planta.uso_medicinal || ""
        });
      } catch (err) {
        console.error(err);
        alert("Erro ao carregar planta");
      } finally {
        setLoading(false);
      }
    }

    carregar();
  }, [id, navigate]);

  function handleChange(e) {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  }

  async function salvar(e) {
    e.preventDefault();

    try {
      const res = await fetch(`${API_URL}/api/plantas/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form)
      });

      if (!res.ok) throw new Error("Erro ao salvar");

      alert("✅ Planta atualizada com sucesso");
      navigate("/");
    } catch (err) {
      alert("❌ Erro ao salvar planta");
      console.error(err);
    }
  }

  if (loading) return <p>Carregando...</p>;

  return (
    <div>
      <h1>✏️ Editar Planta</h1>

      <form onSubmit={salvar} style={{ maxWidth: 450 }}>
        <label>
          Nome popular
          <input
            name="nome_popular"
            value={form.nome_popular}
            onChange={handleChange}
            required
            style={input}
          />
        </label>

        <label>
          Nome científico
          <input
            name="nome_cientifico"
            value={form.nome_cientifico}
            onChange={handleChange}
            style={input}
          />
        </label>

        <label>
          Uso medicinal
          <textarea
            name="uso_medicinal"
            value={form.uso_medicinal}
            onChange={handleChange}
            style={textarea}
          />
        </label>

        <button type="submit">Salvar alterações</button>
      </form>

      <h3 style={{ marginTop: 30 }}>📷 Fotos da planta</h3>

      <UploadFotos
        plantaId={id}
        onUpload={() => window.location.reload()}
      />

      <GaleriaFotos plantaId={id} />
    </div>
  );
}

const input = {
  width: "100%",
  marginBottom: 10
};

const textarea = {
  width: "100%",
  marginBottom: 10,
  minHeight: 80
};
