import { useState } from 'react';
import browniesImage from '../assets/brownies.webp';
import savoryImage from '../assets/makanan_gurih.webp';
import CheckoutModal from './menu/CheckoutModal.jsx';
import ProductDetailsModal from './menu/ProductDetailsModal.jsx';

export default function MenuCard({ item }) {
  const [activeModal, setActiveModal] = useState(null);
  const productImage =
    item.image || (item.name.toLowerCase().includes('brownies') ? browniesImage : savoryImage);
  const priceFormatter = new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    maximumFractionDigits: 0,
  });
  const formattedPrice = priceFormatter.format(Number(item.price));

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

        <span aria-hidden="true" className="text-xl text-[#b32624]">
          ♡
        </span>
      </div>
      <span
        className={`mt-3 inline-block rounded-full px-3 py-1.5 text-right text-xs font-bold ${
          item.is_available ? 'bg-emerald-100 text-emerald-800' : 'bg-rose-100 text-rose-800'
        }`}
      >
        {item.is_available ? 'Tersedia' : 'Tidak tersedia'}
      </span>
      <p className="mt-3 font-extrabold text-[#b32624]">{formattedPrice}</p>

      <button
        type="button"
        onClick={() => setActiveModal('details')}
        className="mt-4 w-full rounded-xl bg-[#b32624] px-4 py-2.5 text-sm font-bold text-white transition hover:bg-[#85201c] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#b32624]"
      >
        Detail Product
      </button>
    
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
          formattedPrice={formattedPrice}
          onClose={() => setActiveModal(null)}
          onBack={() => setActiveModal('details')}
        />
      )}
    </article>
  );
}
