const API_URL = "http://localhost:3000";

export async function apiFetch(path, options = {}) {
  const token = localStorage.getItem("token");

  const headers = {
    "Content-Type": "application/json",
    ...(token && { Authorization: `Bearer ${token}` }),
    ...(options.headers || {}),
  };

  let response;

  try {
    response = await fetch(`${API_URL}${path}`, {
      ...options,
      headers,
    });
  } catch (err) {
    console.error("❌ Erro de conexão com a API:", err);
    throw new Error("Não foi possível conectar ao servidor");
  }

  if (!response.ok) {
    const text = await response.text();
    console.error("❌ Erro da API:", text);
    throw new Error(text || "Erro na requisição");
  }

  return response.json();
}

/* ==========================
   APIs específicas
========================== */

export const AuthAPI = {
  login: (data) =>
    apiFetch("/auth/login", {
      method: "POST",
      body: JSON.stringify(data),
    }),
};

export const PlantsAPI = {
  list: (query = "") => apiFetch(`/api/plants${query}`),

  get: (id) => apiFetch(`/api/plants/${id}`),

  create: (data) =>
    apiFetch("/api/plants", {
      method: "POST",
      body: JSON.stringify(data),
    }),

  update: (id, data) =>
    apiFetch(`/api/plants/${id}`, {
      method: "PUT",
      body: JSON.stringify(data),
    }),

  remove: (id) =>
    apiFetch(`/api/plants/${id}`, {
      method: "DELETE",
    }),
};
