import { ArrowLeft } from 'lucide-react';
import { Link, Navigate, useNavigate } from 'react-router-dom';
import CheckoutForm from '../components/menu/CheckoutForm.jsx';
import useCart from '../hooks/useCart.js';

export default function CheckoutPage() {
  const { items } = useCart();
  const navigate = useNavigate();

  if (items.length === 0) {
    return <Navigate to="/keranjang" replace />;
  }

  return (
    <div className="min-h-screen bg-[#fffaf2] text-[#3d2116]">
      <section className="border-b border-[#f0e2d0] bg-gradient-to-br from-[#fff3dc] via-[#fffaf2] to-[#fbe6d9]">
        <div className="mx-auto max-w-4xl px-5 py-10 sm:px-8 sm:py-14">
          <Link
            to="/keranjang"
            className="inline-flex items-center gap-2 text-sm font-bold text-[#8b5a36] transition hover:text-[#b32624]"
          >
            <ArrowLeft size={17} aria-hidden="true" /> Kembali ke keranjang
          </Link>
          <p className="mt-7 text-sm font-bold uppercase tracking-[0.18em] text-[#9b6b32]">
            Satu langkah lagi
          </p>
          <h1 className="mt-2 text-4xl font-black tracking-tight sm:text-5xl">
            Checkout <span className="text-[#b32624]">Pesanan</span>
          </h1>
          <p className="mt-3 max-w-xl leading-7 text-[#806756]">
            Lengkapi informasi dan pilih metode pembayaran untuk pesananmu.
          </p>
        </div>
      </section>

      <main className="mx-auto max-w-4xl px-5 py-8 sm:px-8 sm:py-10">
        <section className="overflow-hidden rounded-3xl border border-[#f0e2d0] bg-white shadow-sm">
          <CheckoutForm
            items={items}
            titleId="cart-checkout-title"
            onClose={() => navigate('/keranjang')}
            onBack={() => navigate('/keranjang')}
          />
        </section>
      </main>
    </div>
  );
}
