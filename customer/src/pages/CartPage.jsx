import { ArrowLeft, Minus, Plus, ShoppingBag, Trash2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import useCart from '../hooks/useCart.js';
import browniesImage from '../assets/brownies.webp';
import savoryImage from '../assets/makanan_gurih.webp';

const priceFormatter = new Intl.NumberFormat('id-ID', {
  style: 'currency',
  currency: 'IDR',
  maximumFractionDigits: 0,
});

export default function CartPage() {
  const { items, itemCount, subtotal, storageError, updateQuantity, removeItem, clearCart } =
    useCart();

  return (
    <div className="min-h-screen bg-[#fffaf2] text-[#3d2116]">
      <section className="relative isolate overflow-hidden border-b border-[#f0e2d0] bg-linear-to-br from-[#fff3dc] via-[#fffaf2] to-[#fbe6d9]">
        <div className="absolute -right-20 -top-24 -z-10 h-80 w-80 rounded-full bg-[#f7d88e]/35 blur-3xl" />
        <div className="mx-auto max-w-7xl px-5 py-12 sm:px-8 sm:py-16 lg:px-12">
          <Link
            to="/menu"
            className="inline-flex items-center gap-2 text-sm font-bold text-[#8b5a36] transition hover:text-[#b32624]"
          >
            <ArrowLeft size={17} aria-hidden="true" /> Kembali ke menu
          </Link>
          <div className="mt-7 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-sm font-bold uppercase tracking-[0.18em] text-[#9b6b32]">
                Pilihan lezatmu
              </p>
              <h1 className="mt-2 text-4xl font-black tracking-tight sm:text-5xl">
                Keranjang <span className="text-[#b32624]">Belanja</span>
              </h1>
              <p className="mt-3 max-w-xl leading-7 text-[#806756]">
                Cek kembali pilihan jajanan favoritmu sebelum melanjutkan.
              </p>
            </div>
            <div className="inline-flex w-fit items-center gap-3 rounded-2xl border border-white/80 bg-white/80 px-5 py-3 shadow-sm">
              <span className="grid h-11 w-11 place-items-center rounded-xl bg-[#fff0d4] text-[#b32624]">
                <ShoppingBag size={21} aria-hidden="true" />
              </span>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-[#92745e]">
                  Total item
                </p>
                <p className="text-lg font-black">{itemCount} produk</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <main className="mx-auto max-w-7xl px-5 py-9 sm:px-8 sm:py-12 lg:px-12">
        {storageError && (
          <p role="alert" className="mb-5 rounded-xl border border-rose-200 bg-rose-50 p-4 text-sm text-rose-800">
            {storageError}
          </p>
        )}

        {items.length === 0 ? (
          <section className="mx-auto max-w-2xl rounded-[2rem] border border-[#f0e2d0] bg-white px-6 py-14 text-center shadow-sm sm:px-12">
            <span className="mx-auto grid h-20 w-20 place-items-center rounded-3xl bg-[#fff3dc] text-[#b32624]">
              <ShoppingBag size={34} aria-hidden="true" />
            </span>
            <h2 className="mt-6 text-2xl font-black">Keranjangmu masih kosong</h2>
            <p className="mx-auto mt-3 max-w-md leading-7 text-[#806756]">
              Yuk, temukan camilan favoritmu dan tambahkan ke keranjang. Pilihan manis dan gurih
              sudah menanti!
            </p>
            <Link
              to="/menu"
              className="mt-7 inline-flex rounded-xl bg-[#b32624] px-6 py-3 font-bold text-white transition hover:bg-[#85201c] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#b32624]"
            >
              Jelajahi menu
            </Link>
          </section>
        ) : (
          <div className="grid items-start gap-7 lg:grid-cols-[minmax(0,1fr)_360px]">
            <section aria-label="Daftar produk di keranjang" className="space-y-4">
              <div className="flex items-center justify-between gap-3">
                <h2 className="text-xl font-black sm:text-2xl">Pesanan kamu</h2>
                <button
                  type="button"
                  onClick={clearCart}
                  className="inline-flex items-center gap-1.5 rounded-lg px-2 py-2 text-sm font-semibold text-[#987565] transition hover:bg-rose-50 hover:text-rose-700"
                >
                  <Trash2 size={15} aria-hidden="true" /> Kosongkan
                </button>
              </div>

              {items.map((item) => {
                const productImage =
                  item.image ||
                  (item.name.toLowerCase().includes('brownies') ? browniesImage : savoryImage);
                return (
                  <article
                    key={item.id}
                    className="flex flex-col gap-4 rounded-3xl border border-[#f0e2d0] bg-white p-4 shadow-sm sm:flex-row sm:items-center sm:p-5"
                  >
                    <img
                      src={productImage}
                      alt={item.name}
                      className="h-32 w-full rounded-2xl bg-[#f5e1c4] object-cover sm:h-28 sm:w-36"
                    />
                    <div className="min-w-0 flex-1">
                      <div className="flex items-start justify-between gap-3">
                        <div className="min-w-0">
                          <h3 className="text-lg font-extrabold">{item.name}</h3>
                          {item.description && (
                            <p className="mt-1 wrap-break-word line-clamp-2 text-sm leading-6 text-[#806756]">
                              {item.description}
                            </p>
                          )}
                        </div>
                        <button
                          type="button"
                          onClick={() => removeItem(item.id)}
                          aria-label={`Hapus ${item.name} dari keranjang`}
                          className="rounded-lg p-2 text-[#a88b7a] transition hover:bg-rose-50 hover:text-rose-700"
                        >
                          <Trash2 size={18} aria-hidden="true" />
                        </button>
                      </div>
                      <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                        <div className="inline-flex items-center rounded-xl border border-[#ead9c5] bg-[#fffaf2] p-1">
                          <button
                            type="button"
                            onClick={() => updateQuantity(item.id, item.quantity - 1)}
                            aria-label={`Kurangi jumlah ${item.name}`}
                            className="grid h-8 w-8 place-items-center rounded-lg text-[#806756] transition hover:bg-white hover:text-[#b32624]"
                          >
                            <Minus size={15} aria-hidden="true" />
                          </button>
                          <span className="min-w-9 text-center text-sm font-bold" aria-live="polite">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => updateQuantity(item.id, item.quantity + 1)}
                            aria-label={`Tambah jumlah ${item.name}`}
                            disabled={item.quantity >= 99}
                            className="grid h-8 w-8 place-items-center rounded-lg text-[#806756] transition hover:bg-white hover:text-[#b32624] disabled:cursor-not-allowed disabled:opacity-40"
                          >
                            <Plus size={15} aria-hidden="true" />
                          </button>
                        </div>
                        <p className="font-extrabold text-[#b32624]">
                          {priceFormatter.format(item.price * item.quantity)}
                        </p>
                      </div>
                    </div>
                  </article>
                );
              })}
            </section>

            <aside className="rounded-3xl border border-[#f0e2d0] bg-white p-6 shadow-sm lg:sticky lg:top-28">
              <p className="text-sm font-bold uppercase tracking-[0.16em] text-[#9b6b32]">
                Ringkasan
              </p>
              <h2 className="mt-2 text-2xl font-black">Total belanja</h2>
              <div className="mt-6 space-y-3 border-b border-dashed border-[#ead9c5] pb-5 text-sm">
                <div className="flex justify-between gap-4 text-[#806756]">
                  <span>{itemCount} item</span>
                  <span>{priceFormatter.format(subtotal)}</span>
                </div>
                <div className="flex justify-between gap-4 text-[#806756]">
                  <span>Biaya tambahan</span>
                  <span className="font-semibold text-emerald-700">Dihitung saat pemesanan</span>
                </div>
              </div>
              <div className="flex items-center justify-between gap-4 py-5">
                <span className="font-bold">Subtotal</span>
                <span className="text-xl font-black text-[#b32624]">
                  {priceFormatter.format(subtotal)}
                </span>
              </div>
              <p className="rounded-xl bg-[#fff8e9] p-3 text-xs leading-5 text-[#806756]">
                Harga akhir dan ketersediaan akan dikonfirmasi saat kamu melakukan pemesanan.
              </p>
              <Link
                to="/checkout"
                className="mt-5 flex w-full items-center justify-center rounded-xl bg-[#b32624] px-4 py-3 font-bold text-white transition hover:bg-[#85201c] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#b32624]"
              >
                Checkout
              </Link>
            </aside>
          </div>
        )}
      </main>
    </div>
  );
}
