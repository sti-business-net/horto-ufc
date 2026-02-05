import { Link, useNavigate } from "react-router-dom";

export default function Menu() {
  const navigate = useNavigate();

  const logout = () => {
    localStorage.removeItem("token");
    navigate("/");
  };

  return (
    <aside
      style={{
        width: 220,
        background: "#1f2937",
        color: "#fff",
        padding: 20,
        minHeight: "100vh",
      }}
    >
      <h2 style={{ marginBottom: 30 }}>🌱 Horto</h2>

      <nav style={{ display: "flex", flexDirection: "column", gap: 10 }}>
        <Link to="/dashboard" style={linkStyle}>
          Dashboard
        </Link>

        <Link to="/plants" style={linkStyle}>
          Plantas Medicinais
        </Link>

        {/* futuros CRUDs */}
        {/* <Link to="/categorias" style={linkStyle}>Categorias</Link> */}
        {/* <Link to="/usuarios" style={linkStyle}>Usuários</Link> */}
      </nav>

      <button
        onClick={logout}
        style={{
          marginTop: 40,
          width: "100%",
          padding: 10,
          background: "#dc2626",
          color: "#fff",
          border: "none",
          cursor: "pointer",
        }}
      >
        Sair
      </button>
    </aside>
  );
}

const linkStyle = {
  color: "#fff",
  textDecoration: "none",
  padding: "8px 12px",
  borderRadius: 4,
  background: "#374151",
};
