import React, { useState, useEffect } from "react";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:3000";

export default function UploadFotos({ plantaId, onUpload }) {
  const [files, setFiles] = useState([]);
  const [loading, setLoading] = useState(false);

  function handleChange(e) {
    setFiles(e.target.files);
  }

  async function enviarFotos() {
    if (files.length === 0) {
      alert("Selecione ao menos uma foto");
      return;
    }

    setLoading(true);

    try {
      const formData = new FormData();

      for (const file of files) {
        formData.append("fotos", file);
      }

      const res = await fetch(
        `${API_URL}/api/plantas/${plantaId}/fotos`,
        {
          method: "POST",
          body: formData
        }
      );

      if (!res.ok) {
        throw new Error("Erro no upload");
      }

      alert("📷 Fotos enviadas com sucesso!");

      setFiles([]);

      if (onUpload) {
        onUpload(); // força recarregar galeria
      }

    } catch (err) {
      console.error(err);
      alert("❌ Erro ao enviar fotos");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div style={{ marginTop: 10 }}>
      <input
        type="file"
        multiple
        accept="image/*"
        onChange={handleChange}
      />

      <button
        onClick={enviarFotos}
        disabled={loading}
        style={{ marginLeft: 10 }}
      >
        {loading ? "Enviando..." : "➕ Adicionar fotos"}
      </button>
    </div>
  );
}
