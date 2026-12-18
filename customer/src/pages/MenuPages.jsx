import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import MenuCard from '../components/MenuCard.jsx';
import useProducts from '../hooks/useProducts.js';

export default function MenuPages() {
  const { products, isLoading, error } = useProducts();

  return (
    <div className="min-h-screen overflow-hidden bg-[#fffaf2] text-[#3d2116]" id="menu">
      <section className="relative isolate">
        <div className="absolute -left-24 top-8 -z-10 h-72 w-72 rounded-full bg-[#f7d88e]/35 blur-3xl" />
        <div className="absolute -right-20 bottom-0 -z-10 h-80 w-80 rounded-full bg-[#f2b7a0]/30 blur-3xl" />

        <div className="mx-auto max-w-7xl px-5 pb-12 pt-12 sm:px-8 sm:pb-16 sm:pt-16 lg:px-12">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <div className="text-center sm:text-left">
              <h1 className="text-4xl font-black tracking-tight sm:text-5xl">
                Daftar Menu <span className="text-[#b32624]">Jajan Times</span>
              </h1>
              <p className="mt-4 max-w-xl leading-7 text-[#806756]">
                Menu jajan times yang bisa kamu pilih, mulai dari yang manis sampai yang gurih,
                semua ada di sini.
              </p>
            </div>
            <div className="flex shrink-0 flex-col items-center gap-3 sm:items-end">
              <Link
                to="/rekomendasi"
                className="inline-flex items-center gap-2 rounded-full bg-[#b32624] px-5 py-3 font-bold text-white transition hover:bg-[#85201c]"
              >
                Coba rekomendasi produk <ArrowRight aria-hidden="true" size={16} />
              </Link>
              <a
                href="https://wa.me/6289667723845"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 font-bold text-[#b32624] transition hover:text-[#85201c]"
              >
                Pesan via WhatsApp <ArrowRight aria-hidden="true" size={16} />
              </a>
            </div>
          </div>
        </div>
      </section>

      <section id="menu" className="mx-auto max-w-7xl px-5 pb-16 sm:px-8 sm:pb-24 lg:px-12">
        <div className="mb-7 flex items-end justify-between gap-4 border-b border-[#ead9c5] pb-4">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.16em] text-[#9b6b32]">
              Pilihan untukmu
            </p>
            <h2 className="mt-1 text-2xl font-black sm:text-3xl">Menu favorit</h2>
          </div>
          <span className="text-sm font-semibold text-[#92745e]">{products.length} pilihan</span>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {isLoading && <p className="col-span-full text-[#806756]">Memuat produk...</p>}
          {error && <p role="alert" className="col-span-full text-red-700">{error}</p>}
          {!isLoading && !error && products.length === 0 && (
            <p className="col-span-full text-[#806756]">Belum ada produk yang tersedia.</p>
          )}
          {!isLoading && !error && products.some((item) => !item.is_available && Number(item.price) === 0) && (
            <p className="col-span-full rounded-xl bg-amber-50 p-4 text-sm text-amber-900">
              Beberapa produk rekomendasi belum memiliki harga. Produk tersebut dapat dilihat,
              tetapi belum bisa dipesan sampai admin melengkapi datanya.
            </p>
          )}
          {!error && products.map((item) => <MenuCard key={item.id} item={item} />)}
        </div>
      </section>
    </div>
  );
}
