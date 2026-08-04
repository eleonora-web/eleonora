import { apiFetch, setToken } from './apiClient';

// AuthContext is the thing pages should actually call — it wraps these
// functions and also updates the logged-in-user state. These exist as
// the seam to the backend itself.

export async function login(email, password) {
  const { token, user } = await apiFetch('/auth/login', { method: 'POST', body: { email, password }, auth: false });
  setToken(token);
  return user;
}

export async function register({ name, email, password }) {
  const { token, user } = await apiFetch('/auth/register', { method: 'POST', body: { name, email, password }, auth: false });
  setToken(token);
  return user;
}

export async function fetchCurrentUser() {
  const { user } = await apiFetch('/auth/me');
  return user;
}

export async function listUsers() {
  return apiFetch('/auth/users');
}

export function logout() {
  setToken(null);
}
