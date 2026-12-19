import { useState } from 'react';
import { Toast } from '@base-ui/react/toast';
import browniesImage from '../assets/brownies.webp';
import savoryImage from '../assets/makanan_gurih.webp';
import useCart from '../hooks/useCart.js';
import CheckoutModal from './menu/CheckoutModal.jsx';
import ProductDetailsModal from './menu/ProductDetailsModal.jsx';

export default function MenuCard({ item }) {
  const [activeModal, setActiveModal] = useState(null);
  const { addItem, storageError } = useCart();
  const toastManager = Toast.useToastManager();
  const productImage =
    item.image || (item.name.toLowerCase().includes('brownies') ? browniesImage : savoryImage);
  const priceFormatter = new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    maximumFractionDigits: 0,
  });
  const formattedPrice = priceFormatter.format(Number(item.price));

  const handleAddToCart = () => {
    const saved = addItem(item, productImage);
    if (saved) {
      toastManager.add({
        title: 'Berhasil ditambahkan!',
        description: `${item.name} ada di keranjang.`,
        type: 'success',
      });
    }
  };

  return (
    <article className="mt-3 flex flex-col  gap-4 rounded-3xl border border-[#f0e2d0] bg-white p-5 shadow-sm transition duration-200 hover:-translate-y-1 hover:shadow-xl">
      <img
        src={productImage}
        alt={item.name}
        className="aspect-[1.35] h-auto max-w-full rounded-2xl bg-[#f5e1c4] object-cover transition-transform group-hover:scale-[1.02]"
      />

      <div className="flex flex-1 items-stretch justify-between gap-3">
        <div className="flex min-w-0 flex-1 flex-col">
          <h3 className="text-lg font-extrabold">{item.name}</h3>
          <p className="mt-1 flex-1 wrap-break-word text-sm text-[#806756]">
            {item.description}
          </p>
        </div>

        <span aria-hidden="true" className="self-start text-xl text-[#b32624]">
          ♡
        </span>
      </div>
      <div>
        <span
          className={`inline-flex w-fit rounded-full px-3 py-1.5 text-xs font-bold ${
            item.is_available ? 'bg-emerald-100 text-emerald-800' : 'bg-rose-100 text-rose-800'
          }`}
        >
          {item.is_available ? 'Tersedia' : 'Tidak tersedia'}
        </span>
        <p className="mt-3 font-extrabold text-[#b32624]">
          {!item.is_available && Number(item.price) === 0 ? 'Harga belum ditetapkan' : formattedPrice}
        </p>
      </div>

      <div className="flex justify-between items-center ">
        <button
          type="button"
          onClick={handleAddToCart}
          disabled={!item.is_available}
          className="rounded-xl border border-[#b32624] px-3 py-2.5 text-sm font-bold text-[#b32624] transition hover:bg-[#fff3e3] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#b32624] disabled:cursor-not-allowed disabled:border-stone-300 disabled:text-stone-400"
        >
          + Keranjang
        </button>
        <button
          type="button"
          onClick={() => setActiveModal('details')}
          className="rounded-xl bg-[#b32624] px-3 py-2.5 text-sm font-bold text-white transition hover:bg-[#85201c] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#b32624]"
        >
          Detail Product
        </button>
      </div>
      {storageError && (
        <p role="alert" className="mt-2 text-xs text-rose-700">
          {storageError}
        </p>
      )}

      {activeModal === 'details' && (
        <ProductDetailsModal
          isOpen
          item={item}
          productImage={productImage}
          formattedPrice={formattedPrice}
          onClose={() => setActiveModal(null)}
          onOrder={() => setActiveModal('checkout')}
        />
      )}

      {activeModal === 'checkout' && (
        <CheckoutModal
          isOpen
          item={item}
          onClose={() => setActiveModal(null)}
          onBack={() => setActiveModal('details')}
        />
      )}
    </article>
  );
}
