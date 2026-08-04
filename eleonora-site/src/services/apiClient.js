/*
  Thin fetch wrapper shared by every service file — attaches the JWT
  (if the person is logged in), parses JSON, and turns non-2xx responses
  into thrown Errors with the backend's message.
*/

const API_BASE = import.meta.env.VITE_API_BASE_URL;
const TOKEN_KEY = 'eleonora.auth.token';

export function getToken() {
  return window.localStorage.getItem(TOKEN_KEY);
}

export function setToken(token) {
  if (token) window.localStorage.setItem(TOKEN_KEY, token);
  else window.localStorage.removeItem(TOKEN_KEY);
}

export async function apiFetch(path, { method = 'GET', body, auth = true } = {}) {
  if (!API_BASE) {
    throw new Error('VITE_API_BASE_URL არ არის დაყენებული — იხილეთ eleonora-backend/README.md.');
  }

  const headers = { 'Content-Type': 'application/json' };
  const token = auth ? getToken() : null;
  if (token) headers.Authorization = `Bearer ${token}`;

  const res = await fetch(`${API_BASE}${path}`, {
    method,
    headers,
    body: body ? JSON.stringify(body) : undefined,
  });

  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(data.message || `მოთხოვნა ვერ შესრულდა (${res.status})`);
  }
  return data;
}

// Multipart upload (product photos) needs its own path — no JSON body/headers.
export async function apiUpload(path, file) {
  if (!API_BASE) {
    throw new Error('VITE_API_BASE_URL არ არის დაყენებული — იხილეთ eleonora-backend/README.md.');
  }
  const form = new FormData();
  form.append('image', file);

  const token = getToken();
  const res = await fetch(`${API_BASE}${path}`, {
    method: 'POST',
    headers: token ? { Authorization: `Bearer ${token}` } : {},
    body: form,
  });

  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.message || `ატვირთვა ვერ შესრულდა (${res.status})`);
  return data;
}
