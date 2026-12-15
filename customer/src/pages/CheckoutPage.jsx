import { useEffect, useState } from 'react';
import { ArrowLeft } from 'lucide-react';
import { Link, Navigate, useNavigate, useSearchParams } from 'react-router-dom';
import CheckoutForm from '../components/menu/CheckoutForm.jsx';
import useCart from '../hooks/useCart.js';

const apiUrl = import.meta.env.VITE_API_URL || 'http://localhost:3000';
const priceFormatter = new Intl.NumberFormat('id-ID', {
  style: 'currency',
  currency: 'IDR',
  maximumFractionDigits: 0,
});

function OrderStatus({ orderNumber }) {
  const [order, setOrder] = useState(null);
  const [error, setError] = useState('');
  const [refreshKey, setRefreshKey] = useState(0);
  const navigate = useNavigate();

  useEffect(() => {
    let active = true;
    let timeoutId;
    const controller = new AbortController();

    async function loadOrder() {
      try {
        const response = await fetch(
          `${apiUrl}/api/orders/${encodeURIComponent(orderNumber)}`,
          { signal: controller.signal },
        );
        const data = await response.json();
        if (!response.ok || !data.success || !data.order) {
          throw new Error(data.message || 'Status pesanan tidak dapat dimuat.');
        }
        if (active) {
          setOrder(data.order);
          setError('');
          if (data.order.paymentStatus === 'pending') {
            timeoutId = window.setTimeout(loadOrder, 5000);
          }
        }
      } catch (loadError) {
        if (active && loadError.name !== 'AbortError') {
          setError(loadError.message || 'Terjadi kesalahan saat memuat status pesanan.');
        }
      }
    }

    loadOrder();
    return () => {
      active = false;
      controller.abort();
      window.clearTimeout(timeoutId);
    };
  }, [orderNumber, refreshKey]);

  useEffect(() => {
    if (order?.paymentMethod !== 'midtrans' || order.paymentStatus !== 'paid') {
      return undefined;
    }

    const timeoutId = window.setTimeout(() => {
      navigate('/', { replace: true });
    }, 2500);
    return () => window.clearTimeout(timeoutId);
  }, [navigate, order]);

  const statusMessage = {
    paid: 'Pembayaran berhasil diterima. Pesananmu sedang diteruskan ke Jajan Times.',
    pending: 'Menunggu konfirmasi pembayaran dari Midtrans. Halaman ini akan diperbarui otomatis.',
    failed: 'Pembayaran gagal atau kedaluwarsa. Silakan hubungi admin untuk bantuan.',
    unpaid: 'Pesanan dibuat. Pembayaran dilakukan saat pesanan diterima.',
  };
  const isPaid = order?.paymentStatus === 'paid';
  const isFailed = order?.paymentStatus === 'failed';

  return (
    <section className="mx-auto max-w-2xl rounded-3xl border border-[#f0e2d0] bg-white p-6 shadow-sm sm:p-9">
      <p className="text-sm font-bold uppercase tracking-[0.16em] text-[#9b6b32]">
        Status pesanan
      </p>
      <h1 className="mt-2 text-3xl font-black">
        {isPaid ? 'Pembayaran berhasil' : isFailed ? 'Pembayaran belum berhasil' : 'Pesanan diterima'}
      </h1>
      <p className="mt-4 leading-7 text-[#806756]">
        Nomor pesanan: <span className="font-bold text-[#3d2116]">{orderNumber}</span>
      </p>
      {order && (
        <p className="mt-2 font-bold text-[#b32624]">
          Total: {priceFormatter.format(order.totalAmount)}
        </p>
      )}
      <p className="mt-4 rounded-xl bg-[#fffaf2] p-4 leading-7 text-[#806756]" role="status">
        {error || (
          order?.paymentMethod === 'midtrans' && order.paymentStatus === 'paid'
            ? 'Pembayaran berhasil. Anda akan dialihkan ke halaman pelanggan...'
            : statusMessage[order?.paymentStatus]
        ) || 'Memuat status pesanan...'}
      </p>
      <div className="mt-6 flex flex-col gap-3 sm:flex-row">
        {(isFailed || error) && (
          <button
            type="button"
            onClick={() => {
              setOrder(null);
              setRefreshKey((key) => key + 1);
            }}
            className="rounded-xl border border-[#ead9c5] px-4 py-3 font-bold text-[#806756] hover:bg-[#fffaf2]"
          >
            Periksa lagi
          </button>
        )}
        <Link
          to={order?.paymentMethod === 'midtrans' && order.paymentStatus === 'paid' ? '/' : '/menu'}
          className="rounded-xl bg-[#b32624] px-4 py-3 text-center font-bold text-white transition hover:bg-[#85201c]"
        >
          {order?.paymentMethod === 'midtrans' && order.paymentStatus === 'paid'
            ? 'Kembali ke beranda'
            : 'Kembali ke menu'}
        </Link>
      </div>
    </section>
  );
}

export default function CheckoutPage() {
  const { items } = useCart();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const orderNumber = searchParams.get('order');

  if (orderNumber) {
    return (
      <div className="min-h-screen bg-[#fffaf2] px-5 py-10 text-[#3d2116] sm:px-8 sm:py-16">
        <OrderStatus orderNumber={orderNumber} />
      </div>
    );
  }

  if (items.length === 0) {
    return <Navigate to="/keranjang" replace />;
  }

  return (
    <div className="min-h-screen bg-[#fffaf2] text-[#3d2116]">
      <section className="border-b border-[#f0e2d0] bg-linear-to-br from-[#fff3dc] via-[#fffaf2] to-[#fbe6d9]">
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
