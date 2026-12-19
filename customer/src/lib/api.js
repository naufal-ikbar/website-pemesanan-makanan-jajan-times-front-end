const defaultApiUrl = import.meta.env.DEV
  ? 'http://localhost:3000'
  : 'https://dashboard-makanan-jajan-times-backe.vercel.app';

export const API_BASE_URL = (import.meta.env.VITE_API_URL || defaultApiUrl).replace(/\/+$/, '');
