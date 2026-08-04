import { apiFetch } from './apiClient';

/*
  Payment is cash-on-delivery / bank-transfer only for now (see
  eleonora-backend/README.md for why real card payment is a separate,
  later step). Guest checkout is allowed — if the person is logged in,
  the order is linked to their account automatically via the auth token.
*/

export async function placeOrder({ items, subtotal, shipping }) {
  return apiFetch('/orders', {
    method: 'POST',
    body: { items, subtotal, shipping, paymentMethod: 'cash_on_delivery' },
  });
}

export async function listMyOrders() {
  return apiFetch('/orders/mine');
}

export async function listAllOrders() {
  return apiFetch('/orders');
}

export async function updateOrderStatus(id, status) {
  return apiFetch(`/orders/${id}/status`, { method: 'PATCH', body: { status } });
}
