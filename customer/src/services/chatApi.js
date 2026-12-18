const CHAT_API_URL =
  import.meta.env.VITE_CHAT_API_URL ?? 'https://jajantimes-chatbot-api.onrender.com';

export async function sendChatMessage(query, history) {
  let response;

  try {
    response = await fetch(`${CHAT_API_URL}/chat`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ query, history }),
    });
  } catch (error) {
    throw new Error(
      'Tidak dapat terhubung ke layanan chatbot. Periksa koneksi internet Anda lalu coba lagi.',
      { cause: error },
    );
  }

  if (!response.ok) {
    throw new Error(`Layanan chatbot gagal merespons (HTTP ${response.status}). Coba lagi nanti.`);
  }

  let data;
  try {
    data = await response.json();
  } catch (error) {
    throw new Error('Respons dari layanan chatbot tidak dapat dibaca.', { cause: error });
  }

  if (
    typeof data.response !== 'string' ||
    !Array.isArray(data.history) ||
    !data.history.every((item) => typeof item === 'string')
  ) {
    throw new Error('Format respons dari layanan chatbot tidak sesuai.');
  }

  return data;
}
