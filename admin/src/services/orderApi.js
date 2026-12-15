const API_URL = `${(import.meta.env.VITE_API_URL || 'http://localhost:3000').replace(/\/$/, '')}/api/orders`;

export async function requestOrders(path = '', options = {}, onAuthExpired) {
  const token = localStorage.getItem('jajan_times_token');
  const response = await fetch(`${API_URL}${path}`, {
    ...options,
    headers: {
      ...(options.body ? { 'Content-Type': 'application/json' } : {}),
      ...(options.headers || {}),
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
  });
  const data = await response.json();

  if (response.status === 401) {
    onAuthExpired?.('Sesi login sudah tidak berlaku. Silakan masuk kembali untuk melanjutkan.');
    throw new Error('Sesi login sudah tidak berlaku. Silakan masuk kembali untuk melanjutkan.');
  }

  if (!response.ok || !data.success) {
    throw new Error(data.message || 'Permintaan pesanan gagal diproses');
  }

  return data;
}
