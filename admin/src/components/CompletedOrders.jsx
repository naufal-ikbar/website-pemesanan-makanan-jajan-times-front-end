import { useCallback, useEffect, useMemo, useState } from 'react';
import { requestOrders } from '../services/orderApi';

const formatCurrency = (value) =>
  new Intl.NumberFormat('id-ID', { maximumFractionDigits: 2 }).format(Number(value) || 0);

const formatDate = (value) =>
  value
    ? new Intl.DateTimeFormat('id-ID', { dateStyle: 'medium', timeStyle: 'short' }).format(
        new Date(value),
      )
    : '-';

const getPaymentLabel = (order) => {
  if (order.payment_provider === 'manual') return 'Tunai';
  return order.payment_type
    ? `Midtrans (${order.payment_type.toUpperCase()})`
    : 'Midtrans';
};

function isToday(value) {
  return value && new Date(value).toDateString() === new Date().toDateString();
}

export default function CompletedOrders({ onAuthExpired }) {
  const [orders, setOrders] = useState([]);
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterPayment, setFilterPayment] = useState('ALL');
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState('');

  const loadOrders = useCallback(async () => {
    setIsLoading(true);
    setErrorMessage('');
    try {
      const data = await requestOrders('', {}, onAuthExpired);
      setOrders(data.orders.filter((order) => order.status === 'completed'));
    } catch (error) {
      setErrorMessage(error.message || 'Gagal memuat pesanan selesai');
    } finally {
      setIsLoading(false);
    }
  }, [onAuthExpired]);

  useEffect(() => {
    let isCurrent = true;
    requestOrders('', {}, onAuthExpired)
      .then((data) => {
        if (isCurrent) setOrders(data.orders.filter((order) => order.status === 'completed'));
      })
      .catch((error) => {
        if (isCurrent) setErrorMessage(error.message || 'Gagal memuat pesanan selesai');
      })
      .finally(() => {
        if (isCurrent) setIsLoading(false);
      });

    return () => {
      isCurrent = false;
    };
  }, [onAuthExpired]);

  const todayOrders = useMemo(() => orders.filter((order) => isToday(order.completed_at || order.created_at)), [orders]);
  const todayIncome = todayOrders.reduce((sum, order) => sum + Number(order.total_amount), 0);
  const todayCash = todayOrders
    .filter((order) => order.payment_provider === 'manual')
    .reduce((sum, order) => sum + Number(order.total_amount), 0);
  const todayOnline = todayOrders
    .filter((order) => order.payment_provider === 'midtrans')
    .reduce((sum, order) => sum + Number(order.total_amount), 0);

  const filteredOrders = useMemo(() => {
    const normalizedSearch = searchTerm.trim().toLowerCase();
    return orders.filter((order) => {
      const matchesSearch =
        order.order_number.toLowerCase().includes(normalizedSearch) ||
        order.customer_name.toLowerCase().includes(normalizedSearch) ||
        (order.customer_phone || '').includes(normalizedSearch);
      const matchesPayment =
        filterPayment === 'ALL' ||
        (filterPayment === 'CASH' && order.payment_provider === 'manual') ||
        (filterPayment === 'MIDTRANS' && order.payment_provider === 'midtrans');
      return matchesSearch && matchesPayment;
    });
  }, [orders, searchTerm, filterPayment]);

  return (
    <div className="min-w-0 space-y-5 sm:space-y-6">
      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        <SummaryCard label="Order Selesai Hari Ini" value={`${todayOrders.length} Pesanan`} />
        <SummaryCard label="Pendapatan Hari Ini" value={`Rp${formatCurrency(todayIncome)}`} accent />
        <div className="flex flex-col items-stretch justify-around gap-3 rounded-2xl border border-gray-200 bg-white p-4 shadow-sm sm:flex-row sm:items-center sm:gap-0 sm:p-5">
          <div className="text-center">
            <span className="block text-xs font-bold text-gray-400">Tunai</span>
            <span className="text-base font-black text-emerald-600">Rp{formatCurrency(todayCash)}</span>
          </div>
          <div className="h-px w-full bg-gray-200 sm:h-8 sm:w-px" />
          <div className="text-center">
            <span className="block text-xs font-bold text-gray-400">Midtrans</span>
            <span className="text-base font-black text-blue-600">Rp{formatCurrency(todayOnline)}</span>
          </div>
        </div>
      </div>

      <section className="space-y-4 rounded-2xl border border-gray-200 bg-white p-3 shadow-sm sm:p-4">
        <div className="flex flex-col justify-between gap-3 md:flex-row md:items-center">
          <label className="relative w-full md:max-w-sm">
            <span className="sr-only">Cari order selesai</span>
            <input
              type="search"
              value={searchTerm}
              onChange={(event) => setSearchTerm(event.target.value)}
              placeholder="Cari nomor order, nama, atau telepon..."
              className="w-full rounded-xl border border-gray-300 py-2.5 pl-4 pr-3 text-sm focus:border-[#9B1B1E] focus:outline-none focus:ring-2 focus:ring-[#9B1B1E]/20"
            />
          </label>
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-bold uppercase text-gray-400">Pembayaran:</span>
            {[
              ['ALL', 'Semua'],
              ['CASH', 'Tunai'],
              ['MIDTRANS', 'Midtrans'],
            ].map(([value, label]) => (
              <button
                key={value}
                type="button"
                onClick={() => setFilterPayment(value)}
                className={`rounded-lg px-3 py-1.5 text-xs font-bold ${
                  filterPayment === value
                    ? 'bg-[#9B1B1E] text-white'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                {label}
              </button>
            ))}
            <button
              type="button"
              onClick={loadOrders}
              className="rounded-lg border border-gray-200 px-3 py-1.5 text-xs font-bold text-gray-700 hover:bg-gray-50"
            >
              Muat ulang
            </button>
          </div>
        </div>

        {errorMessage && (
          <div role="alert" className="flex flex-col gap-2 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-800 sm:flex-row sm:items-center sm:justify-between">
            <span>{errorMessage}</span>
            <button type="button" onClick={loadOrders} className="font-bold underline">
              Coba lagi
            </button>
          </div>
        )}

        <div className="overflow-hidden rounded-xl border border-gray-100">
          <div className="overflow-x-auto">
            <table className="w-full min-w-225 text-left text-sm text-gray-600">
              <thead className="border-b border-gray-200 bg-[#FAF8F5] text-xs font-bold uppercase tracking-wider text-gray-500">
                <tr>
                  <th className="px-5 py-4">Nomor Order</th>
                  <th className="px-5 py-4">Waktu Selesai</th>
                  <th className="px-5 py-4">Pelanggan</th>
                  <th className="px-5 py-4">Pesanan</th>
                  <th className="px-5 py-4">Pembayaran</th>
                  <th className="px-5 py-4">Total</th>
                  <th className="px-5 py-4 text-right">Rincian</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {isLoading ? (
                  <tr><td colSpan="7" className="py-10 text-center text-gray-500">Memuat pesanan...</td></tr>
                ) : filteredOrders.length === 0 ? (
                  <tr>
                    <td colSpan="7" className="py-10 text-center text-gray-500">
                      {orders.length ? 'Tidak ada order yang cocok dengan pencarian.' : 'Belum ada order selesai.'}
                    </td>
                  </tr>
                ) : (
                  filteredOrders.map((order) => (
                    <tr key={order.id} className="transition-colors hover:bg-red-50/20">
                      <td className="whitespace-nowrap px-5 py-4 font-bold text-gray-900">{order.order_number}</td>
                      <td className="whitespace-nowrap px-5 py-4 text-xs">{formatDate(order.completed_at || order.updated_at)}</td>
                      <td className="px-5 py-4">
                        <p className="font-bold text-gray-800">{order.customer_name}</p>
                        <p className="text-xs text-gray-500">{order.customer_phone || 'Tanpa nomor telepon'}</p>
                      </td>
                      <td className="max-w-sm px-5 py-4 text-xs">
                        {order.items.map((item) => `${item.quantity}x ${item.productName}`).join(', ')}
                      </td>
                      <td className="whitespace-nowrap px-5 py-4">{getPaymentLabel(order)}</td>
                      <td className="whitespace-nowrap px-5 py-4 font-black text-gray-900">Rp{formatCurrency(order.total_amount)}</td>
                      <td className="px-5 py-4 text-right">
                        <button
                          type="button"
                          onClick={() => setSelectedOrder(order)}
                          className="rounded-xl bg-gray-100 px-3.5 py-2 text-xs font-bold text-gray-700 shadow-sm transition hover:bg-[#9B1B1E] hover:text-white"
                        >
                          Lihat struk
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {selectedOrder && (
        <div className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-black/60 p-3 backdrop-blur-sm sm:items-center sm:p-4">
          <div className="my-auto w-full max-w-sm overflow-hidden rounded-3xl bg-white shadow-2xl">
            <div id="printable-receipt" className="bg-white p-6 font-mono text-xs text-gray-800">
              <div className="border-b border-dashed border-gray-300 pb-4 text-center">
                <h2 className="font-sans text-lg font-black tracking-wider text-gray-900">JAJAN TIMES</h2>
                <p className="mt-1 font-sans text-[11px] text-gray-500">Komp. Tirta Regency D-2, Pameungpeuk, Kab. Bandung</p>
                <p className="font-sans text-[10px] text-gray-400">WA: 0896-6772-3845 | IG: @jajantimes</p>
              </div>
              <div className="space-y-1 border-b border-dashed border-gray-300 py-3 text-[11px]">
                <ReceiptLine label="No. Order" value={selectedOrder.order_number} />
                <ReceiptLine label="Waktu" value={formatDate(selectedOrder.created_at)} />
                <ReceiptLine label="Pelanggan" value={selectedOrder.customer_name} />
                <ReceiptLine label="Telepon" value={selectedOrder.customer_phone || '-'} />
                <ReceiptLine label="Diproses oleh" value={selectedOrder.handled_by_name || '-'} />
              </div>
              <div className="space-y-2 border-b border-dashed border-gray-300 py-3">
                {selectedOrder.items.map((item) => (
                  <div key={item.id} className="flex items-start justify-between gap-3">
                    <div>
                      <p className="font-bold text-gray-900">{item.productName}</p>
                      <p className="text-[10px] text-gray-500">
                        {item.quantity} x Rp{formatCurrency(item.unitPrice)}
                      </p>
                      {item.customNote && <p className="text-[10px] text-gray-500">Catatan: {item.customNote}</p>}
                    </div>
                    <span className="whitespace-nowrap font-bold">Rp{formatCurrency(item.subtotal)}</span>
                  </div>
                ))}
              </div>
              {selectedOrder.customer_note && (
                <p className="border-b border-dashed border-gray-300 py-3 text-[11px]">
                  Catatan order: {selectedOrder.customer_note}
                </p>
              )}
              <div className="space-y-1.5 border-b border-dashed border-gray-300 py-3 text-xs">
                <ReceiptLine label="Metode bayar" value={getPaymentLabel(selectedOrder)} />
                <ReceiptLine label="Status bayar" value="Lunas" />
                <ReceiptLine label="TOTAL" value={`Rp${formatCurrency(selectedOrder.total_amount)}`} bold />
              </div>
              <div className="pt-4 text-center font-sans text-[10px] text-gray-400">
                <p className="font-bold text-gray-700">*** TERIMA KASIH ***</p>
                <p>Selamat menikmati jajanan khas Jajan Times!</p>
              </div>
            </div>
            <div className="flex gap-2 border-t border-gray-100 bg-gray-50 p-4">
              <button type="button" onClick={() => window.print()} className="flex-1 rounded-xl bg-[#9B1B1E] py-2.5 text-xs font-bold text-white shadow-md hover:bg-[#801417]">
                Cetak Struk
              </button>
              <button type="button" onClick={() => setSelectedOrder(null)} className="rounded-xl bg-gray-200 px-4 py-2.5 text-xs font-bold text-gray-700 hover:bg-gray-300">
                Tutup
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function SummaryCard({ label, value, accent = false }) {
  return (
    <div className="rounded-2xl border border-gray-200 bg-white p-4 shadow-sm sm:p-5">
      <p className="text-xs font-bold uppercase tracking-wider text-gray-400">{label}</p>
      <p className={`mt-2 text-xl font-black sm:text-2xl ${accent ? 'text-[#9B1B1E]' : 'text-gray-800'}`}>
        {value}
      </p>
    </div>
  );
}

function ReceiptLine({ label, value, bold = false }) {
  return (
    <div className={`flex justify-between gap-3 ${bold ? 'text-sm font-black text-gray-900' : 'text-gray-500'}`}>
      <span>{label}:</span>
      <span className="text-right">{value}</span>
    </div>
  );
}
