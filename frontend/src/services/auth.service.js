/*const API_URL = "http://localhost:3000/api";*/
const API_URL = "http://192.168.18.127:3000/api";

/* LOGIN FACIAL */
export async function loginFacial(imageBlob) {
  const formData = new FormData();
  formData.append("foto", imageBlob);

  const res = await fetch(`${API_URL}/auth/login-face`, {
    method: "POST",
    body: formData
  });

  if (!res.ok) {
    throw new Error("Falha no login facial");
  }

  return res.json();
}

/* TOKEN */
export function getToken() {
  return localStorage.getItem("token");
}

export function isAuthenticated() {
  return !!getToken();
}

export function logout() {
  localStorage.removeItem("token");
  localStorage.removeItem("user");
  window.location.href = "/login";
}

/* REQUISIÇÃO PROTEGIDA */
export async function authFetch(url, options = {}) {
  const token = getToken();

  const headers = {
    ...(options.headers || {}),
    Authorization: `Bearer ${token}`
  };

  return fetch(url, { ...options, headers });
}
