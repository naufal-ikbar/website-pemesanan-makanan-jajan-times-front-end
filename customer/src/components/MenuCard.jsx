import { useRef } from 'react';
import browniesImage from '../assets/brownies.webp';
import savoryImage from '../assets/makanan_gurih.webp';

export default function MenuCard({ item }) {
  const detailsDialog = useRef(null);
  const productImage =
    item.image ||
    (item.name.toLowerCase().includes('brownies') ? browniesImage : savoryImage);
  const formattedPrice = new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    maximumFractionDigits: 0,
  }).format(Number(item.price));

  return (
    <article className="group rounded-3xl border border-[#f0e2d0] bg-white p-5 shadow-sm transition duration-200 hover:-translate-y-1 hover:shadow-xl">
      <img
        src={productImage}
        alt={item.name}
        className="aspect-[1.35] w-full rounded-2xl bg-[#f5e1c4] object-cover transition-transform group-hover:scale-[1.02]"
      />

      <div className="mt-5 flex items-start justify-between gap-3">
        <div>
          <h3 className="text-lg font-extrabold">{item.name}</h3>
          <p className="mt-1 text-sm text-[#806756]">{item.description}</p>
        </div>

        <span aria-hidden="true" className="text-xl text-[#b32624]">♡</span>
      </div>

      <p className="mt-4 font-extrabold text-[#b32624]">{formattedPrice}</p>

      <button
        type="button"
        onClick={() => detailsDialog.current?.showModal()}
        className="mt-4 w-full rounded-xl bg-[#b32624] px-4 py-2.5 text-sm font-bold text-white transition hover:bg-[#85201c] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#b32624]"
      >
          Detail Product
      </button>

      <dialog
        ref={detailsDialog}
        aria-labelledby={`product-title-${item.id}`}
        onClick={(event) => {
          if (event.target === detailsDialog.current) {
            detailsDialog.current.close();
          }
        }}
        className="fixed inset-0 m-auto max-h-[90vh] w-[calc(100%-2rem)] max-w-md overflow-y-auto rounded-3xl border border-[#f0e2d0] bg-white p-0 text-[#3d2116] shadow-2xl backdrop:bg-[#3d2116]/55"
      >
        <img
          src={productImage}
          alt=""
          className="aspect-[16/9] w-full bg-[#f5e1c4] object-cover"
        />
        <div className="p-6 sm:p-8">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-sm font-bold uppercase tracking-[0.16em] text-[#9b6b32]">
                Detail produk
              </p>
              <h2 id={`product-title-${item.id}`} className="mt-1 text-2xl font-black">
                {item.name}
              </h2>
            </div>
            <button
              type="button"
              onClick={() => detailsDialog.current?.close()}
              aria-label="Tutup detail produk"
              className="rounded-full px-3 py-1 text-2xl leading-none text-[#806756] transition hover:bg-[#fff3e3] hover:text-[#3d2116]"
            >
              &times;
            </button>
          </div>

          <p className="mt-3 leading-7 text-[#806756]">{item.description}</p>
          <p className="mt-4 text-xl font-extrabold text-[#b32624]">{formattedPrice}</p>

          <dl
            aria-label="Informasi produk"
            className="mt-6 divide-y divide-[#ead9c5] rounded-2xl border border-[#f0e2d0] bg-[#fffaf2] px-4 text-sm"
          >
            <div className="flex items-center justify-between gap-3 py-3">
              <dt className="shrink-0 text-[#806756]">Kategori</dt>
              <dd>
                <span className="inline-block rounded-full bg-amber-100 px-3 py-1.5 text-right text-xs font-bold text-amber-900">
                  {item.category_name || 'Menu Jajan Times'}
                </span>
              </dd>
            </div>
            <div className="flex items-center justify-between gap-3 py-3">
              <dt className="shrink-0 text-[#806756]">Ketersediaan</dt>
              <dd>
                <span
                  className={`inline-block rounded-full px-3 py-1.5 text-right text-xs font-bold ${
                    item.is_available
                      ? 'bg-emerald-100 text-emerald-800'
                      : 'bg-rose-100 text-rose-800'
                  }`}
                >
                  {item.is_available ? 'Tersedia' : 'Tidak tersedia'}
                </span>
              </dd>
            </div>
            <div className="flex items-center justify-between gap-3 py-3">
              <dt className="shrink-0 text-[#806756]">Permintaan khusus</dt>
              <dd>
                <span
                  className={`inline-block rounded-full px-3 py-1.5 text-right text-xs font-bold ${
                    item.is_customizable
                      ? 'bg-violet-100 text-violet-800'
                      : 'bg-stone-100 text-stone-700'
                  }`}
                >
                  {item.is_customizable ? 'Bisa request khusus' : 'Sesuai pilihan menu'}
                </span>
              </dd>
            </div>
            {/* <div className="flex items-center justify-between gap-3 py-3">
              <dt className="shrink-0 text-[#806756]">Persiapan Makanan</dt>
              <dd>
                <span className="inline-block rounded-full bg-sky-100 px-3 py-1.5 text-right text-xs font-bold text-sky-800">
                  {item.production_type === 'by_order'
                    ? 'Sudah Disiapkan'
                    : 'Dibuat Setelah Dipesan'}
                </span>
              </dd>
            </div> */}
          </dl>
        </div>
      </dialog>
    </article>
  );
}
