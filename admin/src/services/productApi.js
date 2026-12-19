import { API_BASE_URL } from '../lib/api.js';

const API_URL = `${API_BASE_URL}/api/products`;

export async function requestProducts(path = '', options = {}, onAuthExpired) {
  const token = localStorage.getItem('jajan_times_token');
  const response = await fetch(`${API_URL}${path}`, {
    ...options,
    headers: {
      ...(options.body ? { 'Content-Type': 'application/json' } : {}),
      ...(options.headers || {}),
      ...(token && options.method ? { Authorization: `Bearer ${token}` } : {}),
    },
  });
  const data = await response.json();

  if (response.status === 401) {
    onAuthExpired?.('Sesi login sudah tidak berlaku. Silakan masuk kembali untuk melanjutkan.');
    throw new Error('Sesi login sudah tidak berlaku. Silakan masuk kembali untuk melanjutkan.');
  }

  if (!response.ok || !data.success) {
    throw new Error(data.message || 'Permintaan produk gagal diproses');
  }

  return data;
}
