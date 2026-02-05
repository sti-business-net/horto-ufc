import { useEffect, useState } from "react";
import { apiFetch } from "../services/api";

export default function DashboardPage() {
  const [dados, setDados] = useState(null);
  const [erro, setErro] = useState(null);

  useEffect(() => {
    apiFetch("/api/dashboard")
      .then(setDados)
      .catch(() => setErro("Erro ao carregar dashboard"));
  }, []);

  if (erro) {
    return <p>{erro}</p>;
  }

  if (!dados) {
    return <p>Carregando dashboard...</p>;
  }

  return (
    <div>
      <h1>Dashboard</h1>

      <p>
        <strong>Usuário:</strong> {dados.user.usuario}
      </p>

      <p>
        <strong>Perfil:</strong> {dados.user.role}
      </p>

      <p>
        <strong>Status:</strong> {dados.message}
      </p>
    </div>
  );
}
