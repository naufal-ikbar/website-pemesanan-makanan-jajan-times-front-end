import Modal from '../ui/Modal.jsx';

export default function ProductDetailsModal({
  isOpen,
  item,
  productImage,
  formattedPrice,
  onClose,
  onOrder,
}) {
  return (
    <Modal
      isOpen={isOpen}
      titleId={`product-title-${item.id}`}
      onClose={onClose}
    >
      <img
        src={productImage}
        alt=""
        className="aspect-video w-full bg-[#f5e1c4] object-cover"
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
            onClick={onClose}
            aria-label="Tutup detail produk"
            className="rounded-full px-3 py-1 text-2xl leading-none text-[#806756] transition hover:bg-[#fff3e3] hover:text-[#3d2116]"
          >
            &times;
          </button>
        </div>

        <p className="mt-3 leading-7 text-[#806756]">{item.description}</p>
        <p className="mt-4 text-xl font-extrabold text-[#b32624]">
          {!item.is_available && Number(item.price) === 0 ? 'Harga belum ditetapkan' : formattedPrice}
        </p>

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
        </dl>

        <button
          type="button"
          disabled={!item.is_available}
          onClick={onOrder}
          className="mt-6 w-full rounded-xl bg-[#b32624] px-4 py-3 font-bold text-white transition hover:bg-[#85201c] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#b32624] disabled:cursor-not-allowed disabled:bg-stone-300"
        >
          Pesan sekarang
        </button>
      </div>
    </Modal>
  );
}
