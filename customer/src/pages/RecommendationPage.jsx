import { useEffect, useState } from 'react';
import { ArrowRight, Sparkles } from 'lucide-react';
import { getRecommendationProducts, getRecommendations } from '../services/recommendationApi.js';

export default function RecommendationPage() {
  const [products, setProducts] = useState([]);
  const [cart, setCart] = useState([]);
  const [recommendations, setRecommendations] = useState(null);
  const [useGenai, setUseGenai] = useState(true);
  const [isLoadingProducts, setIsLoadingProducts] = useState(true);
  const [isRecommending, setIsRecommending] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  useEffect(() => {
    const controller = new AbortController();
    getRecommendationProducts({ signal: controller.signal })
      .then((data) => setProducts(data.products))
      .catch((error) => {
        if (error.name !== 'AbortError') {
          setErrorMessage(error.message || 'Daftar produk rekomendasi gagal dimuat.');
        }
      })
      .finally(() => {
        if (!controller.signal.aborted) setIsLoadingProducts(false);
      });

    return () => controller.abort();
  }, []);

  const toggleProduct = (product) => {
    setCart((selected) => (
      selected.includes(product)
        ? selected.filter((item) => item !== product)
        : [...selected, product]
    ));
    setRecommendations(null);
    setErrorMessage('');
  };

  const submitCart = async (event) => {
    event.preventDefault();
    setIsRecommending(true);
    setErrorMessage('');
    setRecommendations(null);
    try {
      const data = await getRecommendations(cart, useGenai);
      setRecommendations(data);
    } catch (error) {
      setErrorMessage(error.message || 'Rekomendasi produk gagal dibuat.');
    } finally {
      setIsRecommending(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#fffaf2] text-[#3d2116]">
      <section className="mx-auto max-w-5xl px-5 py-12 sm:px-8 sm:py-16">
        <div className="mb-8 text-center">
          <span className="inline-flex items-center gap-2 rounded-full bg-red-100 px-4 py-2 text-sm font-bold text-[#9b2421]">
            <Sparkles aria-hidden="true" size={16} />
            Rekomendasi Jajan Times
          </span>
          <h1 className="mt-4 text-4xl font-black tracking-tight sm:text-5xl">
            Cari teman <span className="text-[#b32624]">jajanmu</span>
          </h1>
          <p className="mx-auto mt-4 max-w-2xl leading-7 text-[#806756]">
            Pilih produk yang sudah ada di keranjang, lalu kami carikan rekomendasi yang cocok.
          </p>
        </div>

        <form onSubmit={submitCart} className="space-y-6">
          <section className="rounded-3xl border border-[#f0e2d0] bg-white p-5 shadow-sm sm:p-7">
            <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
              <div>
                <h2 className="text-xl font-black">Pilih produk di keranjang</h2>
                <p className="mt-1 text-sm text-[#806756]">
                  {cart.length} produk dipilih
                </p>
              </div>
              {cart.length > 0 && (
                <button
                  type="button"
                  onClick={() => {
                    setCart([]);
                    setRecommendations(null);
                  }}
                  className="text-sm font-bold text-[#b32624] hover:underline"
                >
                  Hapus pilihan
                </button>
              )}
            </div>

            {isLoadingProducts ? (
              <p className="py-8 text-center text-[#806756]" role="status">Memuat daftar produk...</p>
            ) : errorMessage && products.length === 0 ? (
              <div className="rounded-xl bg-red-50 p-4 text-sm text-red-800">
                <p role="alert">{errorMessage}</p>
                <button
                  type="button"
                  onClick={() => window.location.reload()}
                  className="mt-2 font-bold underline"
                >
                  Coba lagi
                </button>
              </div>
            ) : products.length === 0 ? (
              <p className="py-8 text-center text-[#806756]">Belum ada produk rekomendasi.</p>
            ) : (
              <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {products.map((product) => {
                  const isSelected = cart.includes(product);
                  return (
                    <label
                      key={product}
                      className={`flex cursor-pointer items-center gap-3 rounded-2xl border p-4 transition ${
                        isSelected
                          ? 'border-[#b32624] bg-red-50 text-[#8f211f]'
                          : 'border-[#ead9c5] hover:border-[#d8aa68] hover:bg-[#fffaf2]'
                      }`}
                    >
                      <input
                        type="checkbox"
                        checked={isSelected}
                        onChange={() => toggleProduct(product)}
                        className="h-4 w-4 accent-[#b32624]"
                      />
                      <span className="font-bold capitalize">{product}</span>
                    </label>
                  );
                })}
              </div>
            )}

            <label className="mt-5 flex cursor-pointer items-start gap-3 rounded-xl bg-[#fffaf2] p-4 text-sm">
              <input
                type="checkbox"
                checked={useGenai}
                onChange={(event) => setUseGenai(event.target.checked)}
                className="mt-0.5 h-4 w-4 accent-[#b32624]"
              />
              <span>
                <span className="block font-bold">Buat penawaran dengan AI</span>
                <span className="mt-1 block text-[#806756]">
                  Jika dimatikan, penawaran dibuat dengan kalimat template.
                </span>
              </span>
            </label>

            <button
              type="submit"
              disabled={cart.length === 0 || isRecommending || isLoadingProducts || products.length === 0}
              className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#b32624] px-5 py-3.5 font-bold text-white transition hover:bg-[#85201c] disabled:cursor-not-allowed disabled:bg-stone-300 sm:w-auto"
            >
              {isRecommending ? 'Mencari rekomendasi...' : 'Tampilkan rekomendasi'}
              {!isRecommending && <ArrowRight aria-hidden="true" size={18} />}
            </button>
          </section>
        </form>

        {errorMessage && products.length > 0 && (
          <p role="alert" className="mt-5 rounded-xl border border-red-200 bg-red-50 p-4 text-sm font-medium text-red-800">
            {errorMessage}
          </p>
        )}

        {recommendations && (
          <section className="mt-6 rounded-3xl border border-emerald-200 bg-white p-5 shadow-sm sm:p-7">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <p className="text-sm font-bold uppercase tracking-[0.16em] text-emerald-700">
                  Cocok untuk keranjangmu
                </p>
                <h2 className="mt-1 text-2xl font-black">Rekomendasi produk</h2>
              </div>
              <span className="rounded-full bg-emerald-50 px-3 py-1.5 text-xs font-bold capitalize text-emerald-800">
                {recommendations.offer_source === 'gemini' ? 'Dibuat dengan AI' : 'Penawaran template'}
              </span>
            </div>

            {recommendations.recommendations.length > 0 ? (
              <ol className="mt-5 space-y-3">
                {recommendations.recommendations.map((item) => (
                  <li
                    key={`${item.rank}-${item.product}`}
                    className="flex items-center justify-between gap-4 rounded-2xl bg-[#fffaf2] p-4"
                  >
                    <div className="flex items-center gap-3">
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#b32624] text-sm font-black text-white">
                        {item.rank}
                      </span>
                      <span className="font-extrabold capitalize">{item.product}</span>
                    </div>
                    <span className="text-sm font-semibold text-[#806756]">
                      Skor {Number(item.score).toFixed(2)}
                    </span>
                  </li>
                ))}
              </ol>
            ) : (
              <p className="mt-5 rounded-xl bg-[#fffaf2] p-4 text-sm text-[#806756]">
                Belum ada produk tambahan yang cocok untuk kombinasi ini.
              </p>
            )}

            <p className="mt-5 leading-7 text-[#806756]">{recommendations.offer}</p>
            {recommendations.ignored_items?.length > 0 && (
              <p className="mt-3 text-sm text-amber-800">
                Produk yang tidak dikenali: {recommendations.ignored_items.join(', ')}
              </p>
            )}
          </section>
        )}
      </section>
    </div>
  );
}
