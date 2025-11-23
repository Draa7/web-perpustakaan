import axios from 'axios';



export const api = axios.create({
  baseURL: 'http://127.0.0.1:8000/api',  // <- penting: pakai /api
  // withCredentials: false,             // default false, biarkan saja
});

// selipkan token di setiap request
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// REGISTER
export async function register({ name, email, password, password_confirmation }) {
  // JANGAN panggil /sanctum/csrf-cookie
  return api.post('/register', { name, email, password, password_confirmation });
}

// LOGIN
export async function login({ email, password }) {
  const res = await api.post('/login', { email, password });
  // misal backend mengembalikan { token: '...' }
  localStorage.setItem('token', res.data.token);
  return res;
}

export async function logout() {
  try { await api.post('/logout'); } finally {
    localStorage.removeItem('token');
  }
}


export default api;
