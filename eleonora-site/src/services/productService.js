import { apiFetch, apiUpload } from './apiClient';

/*
  Every page reads products through this file — never straight from a
  local array anymore. All of it now talks to the real backend
  (eleonora-backend). If VITE_API_BASE_URL isn't set, every call below
  throws clearly instead of silently failing — see eleonora-backend/README.md.
*/

export async function getProducts() {
  return apiFetch('/products', { auth: false });
}

export async function getProductsByCategory(category) {
  const qs = category ? `?category=${encodeURIComponent(category)}` : '';
  return apiFetch(`/products${qs}`, { auth: false });
}

export async function getProductById(id) {
  try {
    return await apiFetch(`/products/${id}`, { auth: false });
  } catch {
    return null;
  }
}

export async function searchProducts(query) {
  return apiFetch(`/products?q=${encodeURIComponent(query)}`, { auth: false });
}

// --- Admin CRUD — every call requires an admin-role login (see AuthContext) ---

export async function adminAddProduct(product) {
  return apiFetch('/products', { method: 'POST', body: product });
}

export async function adminUpdateProduct(id, patch) {
  return apiFetch(`/products/${id}`, { method: 'PUT', body: patch });
}

export async function adminDeleteProduct(id) {
  return apiFetch(`/products/${id}`, { method: 'DELETE' });
}

// Uploads one photo to Cloudinary via the backend and returns its URL —
// use the result as the product's `image` (or push into `gallery`).
export async function adminUploadProductImage(file) {
  const { url } = await apiUpload('/upload', file);
  return url;
}
