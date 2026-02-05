import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { PlantsAPI } from "../services/api";

export default function PlantaFormPage() {
  const [form, setForm] = useState({
    nome: "",
    nome_cientifico: "",
    descricao: "",
    indicacoes: "",
    modo_uso: "",
  });

  const { id } = useParams();
  const navigate = useNavigate();

  useEffect(() => {
    if (id) {
      PlantsAPI.get(id).then((data) => {
        setForm({
          nome: data.nome || "",
          nome_cientifico: data.nome_cientifico || "",
          descricao: data.descricao || "",
          indicacoes: data.indicacoes || "",
          modo_uso: data.modo_uso || "",
        });
      });
    }
  }, [id]);

  const onChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const salvar = async (e) => {
    e.preventDefault();

    if (!form.nome) {
      alert("O nome da planta é obrigatório");
      return;
    }

    if (id) {
      await PlantsAPI.update(id, form);
    } else {
      await PlantsAPI.create(form);
    }

    navigate("/plants");
  };

  return (
    <div>
      <h1>{id ? "Editar Planta" : "Nova Planta"}</h1>

      <form onSubmit={salvar}>
        <div>
          <label>Nome</label>
          <br />
          <input
            name="nome"
            value={form.nome}
            onChange={onChange}
            required
          />
        </div>

        <div>
          <label>Nome Científico</label>
          <br />
          <input
            name="nome_cientifico"
            value={form.nome_cientifico}
            onChange={onChange}
          />
        </div>

        <div>
          <label>Descrição</label>
          <br />
          <textarea
            name="descricao"
            value={form.descricao}
            onChange={onChange}
          />
        </div>

        <div>
          <label>Indicações</label>
          <br />
          <textarea
            name="indicacoes"
            value={form.indicacoes}
            onChange={onChange}
          />
        </div>

        <div>
          <label>Modo de Uso</label>
          <br />
          <textarea
            name="modo_uso"
            value={form.modo_uso}
            onChange={onChange}
          />
        </div>

        <br />

        <button type="submit">Salvar</button>{" "}
        <button type="button" onClick={() => navigate("/plants")}>
          Cancelar
        </button>
      </form>
    </div>
  );
}
