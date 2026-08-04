import { fetchCurrentUser } from './authService';

export async function getProfile() {
  return fetchCurrentUser();
}

// Not implemented on the backend yet — there's no PATCH /auth/me route.
// Add one in eleonora-backend/src/controllers/authController.js when needed;
// this stays a clear stub until then rather than pretending to work.
export async function updateProfile() {
  throw new Error('პროფილის რედაქტირება ჯერ არ არის backend-ზე დამატებული.');
}
