import { useEffect, useState } from 'react';
import { API_BASE_URL } from '../lib/api.js';

const productsUrl = `${API_BASE_URL}/api/products`;

export default function useProducts() {
  const [products, setProducts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const controller = new AbortController();

    async function loadProducts() {
      try {
        const response = await fetch(productsUrl, { signal: controller.signal });
        if (!response.ok) {
          throw new Error('Daftar produk tidak dapat dimuat.');
        }

        const data = await response.json();
        if (!data.success || !Array.isArray(data.products)) {
          throw new Error(data.message || 'Data produk tidak valid.');
        }

        setProducts(data.products);
      } catch (fetchError) {
        if (fetchError.name !== 'AbortError') {
          setError(fetchError.message || 'Terjadi kesalahan saat memuat produk.');
        }
      } finally {
        if (!controller.signal.aborted) {
          setIsLoading(false);
        }
      }
    }

    loadProducts();
    return () => controller.abort();
  }, []);

  return { products, isLoading, error };
}
