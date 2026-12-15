import { useState } from 'react';
import useCart from '../../hooks/useCart.js';

const apiUrl = import.meta.env.VITE_API_URL || 'http://localhost:3000';

export default function CheckoutForm({
  item,
  items,
  titleId,
  onClose,
  onBack,
}) {
  const [quantity, setQuantity] = useState('1');
  const [phone, setPhone] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [createdOrder, setCreatedOrder] = useState(null);
  const { clearCart } = useCart();
  const priceFormatter = new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    maximumFractionDigits: 0,
  });
  const isCartCheckout = Array.isArray(items);
  const orderItems = isCartCheckout ? items : [{ ...item, quantity: Number(quantity || 0) }];
  const total = orderItems.reduce(
    (sum, orderItem) => sum + Number(orderItem.price) * orderItem.quantity,
    0,
  );
  const checkoutTitleId = titleId || `checkout-title-${item.id}`;

  if (createdOrder) {
    return (
      <section className="p-6 sm:p-8" aria-labelledby={checkoutTitleId}>
        <p className="text-sm font-bold uppercase tracking-[0.16em] text-[#9b6b32]">
          Pesanan dibuat
        </p>
        <h2 id={checkoutTitleId} className="mt-1 text-2xl font-black">
          Terima kasih!
        </h2>
        <p className="mt-3 leading-7 text-[#806756]">
          Pesanan <span className="font-bold text-[#3d2116]">{createdOrder.orderNumber}</span>{' '}
          berhasil dibuat dengan total{' '}
          <span className="font-bold text-[#b32624]">
            {priceFormatter.format(createdOrder.totalAmount)}
          </span>
          . Silakan bayar saat pesanan diterima.
        </p>
        <button
          type="button"
          onClick={onClose}
          className="mt-6 w-full rounded-xl bg-[#b32624] px-4 py-3 font-bold text-white transition hover:bg-[#85201c]"
        >
          Selesai
        </button>
      </section>
    );
  }

  return (
    <form
      onSubmit={async (event) => {
        event.preventDefault();
        setErrorMessage('');
        const formData = new FormData(event.currentTarget);
        const paymentMethod = formData.get('paymentMethod');
        let paymentTab = null;
        if (paymentMethod === 'midtrans') {
          paymentTab = window.open('about:blank', '_blank');
          if (!paymentTab) {
            setErrorMessage('Tab pembayaran diblokir browser. Izinkan pop-up untuk situs ini lalu coba lagi.');
            return;
          }
          paymentTab.opener = null;
        }

        setIsSubmitting(true);
        const orderPayload = {
          items: orderItems.map((orderItem) => ({
            productId: orderItem.id,
            quantity: orderItem.quantity,
          })),
          customerName: formData.get('customerName'),
          phone: formData.get('phone'),
          paymentMethod,
          notes: formData.get('notes'),
        };

        try {
          const response = await fetch(`${apiUrl}/api/orders`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(orderPayload),
          });
          const data = await response.json();
          if (!response.ok || !data.success || !data.order) {
            throw new Error(data.message || 'Pesanan tidak dapat dibuat.');
          }

          if (orderPayload.paymentMethod === 'midtrans') {
            if (!data.order.redirectUrl) {
              throw new Error('Tautan pembayaran tidak tersedia. Silakan hubungi admin.');
            }
            if (isCartCheckout) {
              clearCart();
            }
            paymentTab.location.href = data.order.redirectUrl;
            return;
          }
          if (isCartCheckout) {
            clearCart();
          }
          setCreatedOrder(data.order);
        } catch (submitError) {
          if (paymentTab && !paymentTab.closed) {
            paymentTab.close();
          }
          setErrorMessage(submitError.message || 'Terjadi kesalahan saat membuat pesanan.');
        } finally {
          setIsSubmitting(false);
        }
      }}
      className="p-6 sm:p-8"
    >
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-sm font-bold uppercase tracking-[0.16em] text-[#9b6b32]">
            Checkout
          </p>
          <h2 id={checkoutTitleId} className="mt-1 text-2xl font-black">
            Detail pesanan
          </h2>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="Tutup checkout"
          className="rounded-full px-3 py-1 text-2xl leading-none text-[#806756] transition hover:bg-[#fff3e3] hover:text-[#3d2116]"
        >
          &times;
        </button>
      </div>

      <div className="mt-6 rounded-2xl bg-[#fffaf2] p-4">
        <p className="font-bold">Ringkasan pesanan</p>
        <div className="mt-3 space-y-3">
          {orderItems.map((orderItem) => (
            <div key={orderItem.id} className="flex items-start justify-between gap-4 text-sm">
              <div>
                <p className="font-semibold">{orderItem.name}</p>
                <p className="mt-1 text-[#806756]">
                  {orderItem.quantity} × {priceFormatter.format(Number(orderItem.price))}
                </p>
              </div>
              <p className="shrink-0 font-bold text-[#b32624]">
                {priceFormatter.format(Number(orderItem.price) * orderItem.quantity)}
              </p>
            </div>
          ))}
        </div>
        <div className="mt-4 flex items-center justify-between border-t border-[#ead9c5] pt-3">
          <span className="font-bold">Total</span>
          <span className="font-extrabold text-[#b32624]">{priceFormatter.format(total)}</span>
        </div>
      </div>

      <div className="mt-5 grid gap-4">
        <label className="grid gap-1.5 text-sm font-semibold">
          Nama Pelanggan
          <input
            type="text"
            name="customerName"
            autoComplete="name"
            required
            maxLength={100}
            className="rounded-xl border border-[#ead9c5] px-3 py-2.5 font-normal outline-none transition focus:border-[#b32624] focus:ring-2 focus:ring-[#b32624]/15"
            placeholder="Masukkan nama anda"
          />
        </label>

        <label className="grid gap-1.5 text-sm font-semibold">
          Nomor WhatsApp
          <input
            type="tel"
            name="phone"
            autoComplete="tel"
            inputMode="numeric"
            pattern="[0-9]{8,20}"
            title="Masukkan nomor telepon yang valid."
            required
            maxLength={12}
            value={phone}
            onChange={(event) => setPhone(event.target.value.replace(/\D/g, ''))}
            className="rounded-xl border border-[#ead9c5] px-3 py-2.5 font-normal outline-none transition focus:border-[#b32624] focus:ring-2 focus:ring-[#b32624]/15"
            placeholder="Masukkan nomor WhatsApp anda"
          />
        </label>

        {!isCartCheckout && (
          <label className="grid gap-1.5 text-sm font-semibold">
            Jumlah
            <input
              type="number"
              name="quantity"
              min="1"
              max="99"
              required
              value={quantity}
              onChange={(event) => setQuantity(event.target.value)}
              className="rounded-xl border border-[#ead9c5] px-3 py-2.5 font-normal outline-none transition focus:border-[#b32624] focus:ring-2 focus:ring-[#b32624]/15"
            />
          </label>
        )}

        <fieldset className="grid gap-2">
          <legend className="text-sm font-semibold">Metode pembayaran</legend>
          <div className="grid gap-3 sm:grid-cols-2">
            {[
              { value: 'cash', label: 'Bayar di tempat', description: 'Bayar tunai saat pesanan diterima' },
              {
                value: 'midtrans',
                label: 'Pembayaran online',
                description: 'Pilih transfer bank, e-wallet, QRIS, atau metode lain di halaman pembayaran.',
              },
            ].map((method) => (
              <label
                key={method.value}
                className="flex cursor-pointer items-start gap-3 rounded-xl border border-[#ead9c5] p-3 transition has-checked:border-[#b32624] has-checked:bg-[#fff8f1]"
              >
                <input
                  type="radio"
                  name="paymentMethod"
                  value={method.value}
                  required
                  className="mt-1 accent-[#b32624]"
                />
                <span>
                  <span className="block text-sm font-bold">{method.label}</span>
                  <span className="mt-1 block text-xs font-normal leading-5 text-[#806756]">
                    {method.description}
                  </span>
                </span>
              </label>
            ))}
          </div>
        </fieldset>

        <label className="grid gap-1.5 text-sm font-semibold">
          Catatan pesanan <span className="font-normal text-[#806756]">(opsional / wajib jika custom)</span>
          <textarea
            name="notes"
            rows="3"
            maxLength={500}
            className="resize-y rounded-xl border border-[#ead9c5] px-3 py-2.5 font-normal outline-none transition focus:border-[#b32624] focus:ring-2 focus:ring-[#b32624]/15"
          />
        </label>
      </div>

      {errorMessage && (
        <p role="alert" className="mt-4 rounded-xl bg-rose-50 p-3 text-sm leading-6 text-rose-800">
          {errorMessage}
        </p>
      )}

      <div className="mt-6 flex flex-col-reverse gap-3 sm:flex-row">
        <button
          type="button"
          onClick={onBack}
          className="w-full rounded-xl border border-[#ead9c5] px-4 py-3 font-bold text-[#806756] transition hover:bg-[#fffaf2] sm:w-auto"
        >
          Kembali
        </button>
        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full rounded-xl bg-[#b32624] px-4 py-3 font-bold text-white transition hover:bg-[#85201c] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#b32624] sm:flex-1"
        >
          {isSubmitting ? 'Memproses pesanan...' : 'Buat pesanan'}
        </button>
      </div>
      
    </form>
  );
}
