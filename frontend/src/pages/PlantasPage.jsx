import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { PlantsAPI } from "../services/api";

export default function PlantasPage() {
  const [plants, setPlants] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const loadPlants = async (searchText = "") => {
    setLoading(true);
    setError("");
    try {
      const query = searchText ? `?search=${encodeURIComponent(searchText)}` : "";
      const data = await PlantsAPI.list(query);
      setPlants(data);
    } catch (err) {
      console.error(err);
      setError("Erro ao carregar plantas");
    } finally {
      setLoading(false);
    }
  };

  // carrega lista inicial
  useEffect(() => {
    loadPlants();
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    loadPlants(search);
  };

  return (
    <div>
      <h1>🌱 Plantas Medicinais</h1>

      {/* Barra de ações */}
      <form
        onSubmit={handleSearch}
        style={{
          display: "flex",
          gap: 10,
          alignItems: "center",
          margin: "20px 0",
        }}
      >
        <input
          type="text"
          placeholder="Buscar por nome ou nome científico..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={{
            padding: 8,
            width: 320,
          }}
        />

        <button type="submit" style={{ padding: "8px 14px" }}>
          Buscar
        </button>

        <Link to="/plants/new" style={{ marginLeft: "auto" }}>
          + Nova Planta
        </Link>
      </form>

      {/* Estados */}
      {loading && <p>Carregando plantas...</p>}

      {error && <p style={{ color: "red" }}>{error}</p>}

      {!loading && !error && plants.length === 0 && (
        <p>Nenhuma planta encontrada.</p>
      )}

      {/* Lista */}
      {!loading && plants.length > 0 && (
        <table width="100%" cellPadding="8" style={{ borderCollapse: "collapse" }}>
          <thead>
            <tr>
              <th align="left">Nome</th>
              <th align="left">Nome Científico</th>
              <th align="left">Ações</th>
            </tr>
          </thead>
          <tbody>
            {plants.map((plant) => (
              <tr key={plant.id} style={{ borderTop: "1px solid #ddd" }}>
                <td>
                  <strong>{plant.nome}</strong>
                </td>
                <td>{plant.nome_cientifico || "-"}</td>
                <td>
                  <Link to={`/plants/${plant.id}`}>Editar</Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
