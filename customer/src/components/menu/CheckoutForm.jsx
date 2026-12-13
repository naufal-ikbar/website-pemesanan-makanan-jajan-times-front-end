import { useState } from 'react';

export default function CheckoutForm({
  item,
  items,
  titleId,
  onClose,
  onBack,
}) {
  const [quantity, setQuantity] = useState('1');
  const [checkoutSubmitted, setCheckoutSubmitted] = useState(false);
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

  return (
    <form
      onSubmit={(event) => {
        event.preventDefault();
        setCheckoutSubmitted(true);
      }}
      onChange={() => setCheckoutSubmitted(false)}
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
            inputMode="tel"
            pattern="[0-9+() -]{8,20}"
            title="Masukkan nomor telepon yang valid."
            required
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
              { value: 'cash', label: 'Cash', description: 'Bayar tunai saat pesanan diterima' },
              { value: 'transfer', label: 'Transfer', description: 'Pembayaran melalui transfer bank' },
            ].map((method) => (
              <label
                key={method.value}
                className="flex cursor-pointer items-start gap-3 rounded-xl border border-[#ead9c5] p-3 transition has-[:checked]:border-[#b32624] has-[:checked]:bg-[#fff8f1]"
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

      {checkoutSubmitted && (
        <p
          role="status"
          className="mt-4 rounded-xl bg-amber-50 p-3 text-sm leading-6 text-amber-900"
        >
          Detail checkout berhasil divalidasi. Belum ada pesanan atau transaksi yang dibuat.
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
          className="w-full rounded-xl bg-[#b32624] px-4 py-3 font-bold text-white transition hover:bg-[#85201c] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#b32624] sm:flex-1"
        >
          Validasi checkout
        </button>
      </div>
    </form>
  );
}
