import { API_BASE_URL } from '../lib/api.js';

const API_URL = `${API_BASE_URL}/api/recommendations`;

async function request(path, options = {}) {
  const response = await fetch(`${API_URL}${path}`, {
    ...options,
    headers: {
      ...(options.body ? { 'Content-Type': 'application/json' } : {}),
      ...options.headers,
    },
  });
  const data = await response.json();

  if (!response.ok || !data.success) {
    throw new Error(data.message || 'Permintaan rekomendasi gagal diproses.');
  }

  return data;
}

export function getRecommendationProducts(options = {}) {
  return request('/products', options);
}

export function getRecommendations(cart, useGenai) {
  return request('/recommend', {
    method: 'POST',
    body: JSON.stringify({ cart, use_genai: useGenai }),
  });
}
