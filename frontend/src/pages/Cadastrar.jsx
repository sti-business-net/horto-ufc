import React, { useState, useEffect } from "react";

const API_URL = import.meta.env.VITE_API_URL;

export default function Cadastrar() {
  const [form, setForm] = useState({
    nome_popular: "",
    nome_cientifico: "",
    uso_medicinal: ""
  });

  const [fotos, setFotos] = useState([]);
  const [loading, setLoading] = useState(false);
  const [mensagem, setMensagem] = useState(null);
  const [erro, setErro] = useState(null);

  function handleChange(e) {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  }

  function handleFotos(e) {
    setFotos(e.target.files);
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setLoading(true);
    setMensagem(null);
    setErro(null);

    try {
      /**
       * 1️⃣ Criar planta
       */
      const resPlanta = await fetch(`${API_URL}/api/plantas`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(form)
      });

      if (!resPlanta.ok) {
        throw new Error("Erro ao cadastrar planta");
      }

      const planta = await resPlanta.json();
      const plantaId = planta.id;

      /**
       * 2️⃣ Upload de fotos (se houver)
       */
      if (fotos.length > 0) {
        const formData = new FormData();

        for (const file of fotos) {
          formData.append("fotos", file);
        }

        const resFotos = await fetch(
          `${API_URL}/api/plantas/${plantaId}/fotos`,
          {
            method: "POST",
            body: formData
          }
        );

        if (!resFotos.ok) {
          throw new Error("Erro ao enviar fotos");
        }
      }

      setMensagem("✅ Planta cadastrada com sucesso!");
      setForm({
        nome_popular: "",
        nome_cientifico: "",
        uso_medicinal: ""
      });
      setFotos([]);

    } catch (err) {
      console.error(err);
      setErro("❌ Erro ao cadastrar planta");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div>
      <h1>➕ Cadastrar Planta</h1>

      <form onSubmit={handleSubmit} style={{ maxWidth: 450 }}>
        <label>
          Nome popular *
          <input
            type="text"
            name="nome_popular"
            value={form.nome_popular}
            onChange={handleChange}
            required
            style={{ width: "100%", marginBottom: 10 }}
          />
        </label>

        <label>
          Nome científico
          <input
            type="text"
            name="nome_cientifico"
            value={form.nome_cientifico}
            onChange={handleChange}
            style={{ width: "100%", marginBottom: 10 }}
          />
        </label>

        <label>
          Uso medicinal
          <textarea
            name="uso_medicinal"
            value={form.uso_medicinal}
            onChange={handleChange}
            style={{ width: "100%", marginBottom: 10 }}
          />
        </label>

        <label>
          Fotos da planta
          <input
            type="file"
            multiple
            accept="image/*"
            onChange={handleFotos}
            style={{ width: "100%", marginBottom: 15 }}
          />
        </label>

        <button type="submit" disabled={loading}>
          {loading ? "Salvando..." : "Salvar"}
        </button>
      </form>

      {mensagem && <p style={{ color: "green" }}>{mensagem}</p>}
      {erro && <p style={{ color: "red" }}>{erro}</p>}
    </div>
  );
}
