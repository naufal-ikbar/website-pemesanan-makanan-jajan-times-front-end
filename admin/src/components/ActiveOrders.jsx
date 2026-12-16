import { useCallback, useEffect, useMemo, useState } from 'react';
import { requestOrders } from '../services/orderApi';

const ACTIVE_STATUSES = ['pending', 'confirmed', 'processing', 'ready'];
const NEXT_STATUS = {
  confirmed: { value: 'processing', label: 'Mulai diproses' },
  processing: { value: 'ready', label: 'Tandai siap' },
  ready: { value: 'completed', label: 'Selesaikan order' },
};

const statusLabels = {
  pending: 'Menunggu pembayaran',
  confirmed: 'Dikonfirmasi',
  processing: 'Sedang diproses',
  ready: 'Siap diambil',
};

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

export default function ActiveOrders({ onAuthExpired }) {
  const [orders, setOrders] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('ALL');
  const [isLoading, setIsLoading] = useState(true);
  const [actionOrderNumber, setActionOrderNumber] = useState('');
  const [errorMessage, setErrorMessage] = useState('');
  const [successMessage, setSuccessMessage] = useState('');

  const loadOrders = useCallback(async (showLoading = false) => {
    if (showLoading) setIsLoading(true);
    setErrorMessage('');
    try {
      const data = await requestOrders('', {}, onAuthExpired);
      setOrders(data.orders.filter((order) => ACTIVE_STATUSES.includes(order.status)));
    } catch (error) {
      setErrorMessage(error.message || 'Gagal memuat order aktif');
    } finally {
      setIsLoading(false);
    }
  }, [onAuthExpired]);

  useEffect(() => {
    let isCurrent = true;
    requestOrders('', {}, onAuthExpired)
      .then((data) => {
        if (isCurrent) setOrders(data.orders.filter((order) => ACTIVE_STATUSES.includes(order.status)));
      })
      .catch((error) => {
        if (isCurrent) setErrorMessage(error.message || 'Gagal memuat order aktif');
      })
      .finally(() => {
        if (isCurrent) setIsLoading(false);
      });
    const refreshInterval = window.setInterval(() => loadOrders(), 15000);
    return () => {
      isCurrent = false;
      window.clearInterval(refreshInterval);
    };
  }, [loadOrders, onAuthExpired]);

  const filteredOrders = useMemo(() => {
    const normalizedSearch = searchTerm.trim().toLowerCase();
    return orders.filter((order) => {
      const matchesSearch =
        order.order_number.toLowerCase().includes(normalizedSearch) ||
        order.customer_name.toLowerCase().includes(normalizedSearch) ||
        (order.customer_phone || '').includes(normalizedSearch);
      return matchesSearch && (filterStatus === 'ALL' || order.status === filterStatus);
    });
  }, [orders, searchTerm, filterStatus]);

  const runOrderAction = async (order, action, body, successText) => {
    const orderNumber = order.order_number;
    setActionOrderNumber(orderNumber);
    setErrorMessage('');
    setSuccessMessage('');
    try {
      await requestOrders(`/${encodeURIComponent(orderNumber)}/${action}`, {
        method: 'PATCH',
        body: JSON.stringify(body),
      }, onAuthExpired);
      setSuccessMessage(`${orderNumber}: ${successText}`);
      await loadOrders();
    } catch (error) {
      setErrorMessage(error.message || 'Gagal memperbarui pesanan');
    } finally {
      setActionOrderNumber('');
    }
  };

  const pendingCount = orders.filter(
    (order) => order.payment_status !== 'paid',
  ).length;

  return (
    <div className="space-y-5">
      <section className="flex flex-col justify-between gap-4 rounded-2xl border border-gray-200 bg-white p-4 shadow-sm sm:flex-row sm:items-center sm:p-5">
        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-gray-400">Pesanan yang perlu ditangani</p>
          <p className="mt-1 text-2xl font-black text-gray-900">
            {orders.length} <span className="text-base font-bold text-gray-500">order aktif</span>
          </p>
          <p className="mt-1 text-sm text-gray-500">
            {pendingCount} menunggu pembayaran. Daftar diperbarui otomatis setiap 15 detik.
          </p>
        </div>
        <button
          type="button"
          onClick={() => loadOrders(true)}
          className="rounded-xl border border-gray-200 px-4 py-2.5 text-sm font-bold text-gray-700 hover:bg-gray-50"
        >
          Muat ulang
        </button>
      </section>

      <section className="space-y-4 rounded-2xl border border-gray-200 bg-white p-4 shadow-sm sm:p-5">
        <div className="flex flex-col gap-3 md:flex-row">
          <label className="flex-1">
            <span className="sr-only">Cari order aktif</span>
            <input
              type="search"
              value={searchTerm}
              onChange={(event) => setSearchTerm(event.target.value)}
              placeholder="Cari nomor order, nama, atau telepon..."
              className="w-full rounded-xl border border-gray-300 px-4 py-2.5 text-sm focus:border-[#9B1B1E] focus:outline-none focus:ring-2 focus:ring-[#9B1B1E]/20"
            />
          </label>
          <label className="md:w-56">
            <span className="sr-only">Filter status</span>
            <select
              value={filterStatus}
              onChange={(event) => setFilterStatus(event.target.value)}
              className="w-full rounded-xl border border-gray-300 bg-white px-3 py-2.5 text-sm text-gray-700 focus:border-[#9B1B1E] focus:outline-none focus:ring-2 focus:ring-[#9B1B1E]/20"
            >
              <option value="ALL">Semua status</option>
              <option value="pending">Menunggu pembayaran</option>
              <option value="confirmed">Dikonfirmasi</option>
              <option value="processing">Sedang diproses</option>
              <option value="ready">Siap diambil</option>
            </select>
          </label>
        </div>

        {errorMessage && (
          <div role="alert" className="flex flex-col gap-2 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-800 sm:flex-row sm:items-center sm:justify-between">
            <span>{errorMessage}</span>
            <button type="button" onClick={() => loadOrders(true)} className="font-bold underline">
              Coba lagi
            </button>
          </div>
        )}
        {successMessage && (
          <p role="status" className="rounded-xl border border-green-200 bg-green-50 p-3 text-sm font-semibold text-green-800">
            {successMessage}
          </p>
        )}

        {isLoading ? (
          <p className="rounded-xl bg-gray-50 py-12 text-center text-sm text-gray-500">Memuat order aktif...</p>
        ) : filteredOrders.length === 0 ? (
          <div className="rounded-xl border border-dashed border-gray-300 bg-gray-50 px-5 py-12 text-center">
            <p className="text-lg font-bold text-gray-700">Tidak ada order aktif</p>
            <p className="mt-1 text-sm text-gray-500">
              Pesanan baru dari pelanggan akan tampil di sini setelah checkout.
            </p>
          </div>
        ) : (
          <div className="grid gap-4 xl:grid-cols-2">
            {filteredOrders.map((order) => {
              const nextStatus = NEXT_STATUS[order.status];
              const isWorking = actionOrderNumber === order.order_number;
              return (
                <article key={order.id} className="overflow-hidden rounded-2xl border border-gray-200">
                  <div className="flex flex-col justify-between gap-3 border-b border-gray-100 bg-[#FAF8F5] p-4 sm:flex-row sm:items-start">
                    <div className="min-w-0">
                      <p className="break-all font-black text-gray-900">{order.order_number}</p>
                      <p className="mt-1 text-xs text-gray-500">{formatDate(order.created_at)}</p>
                    </div>
                    <span className={`w-fit rounded-full px-3 py-1 text-xs font-bold ${
                      order.status === 'ready'
                        ? 'bg-emerald-100 text-emerald-800'
                        : order.payment_status === 'paid'
                          ? 'bg-blue-100 text-blue-800'
                          : 'bg-amber-100 text-amber-800'
                    }`}>
                      {statusLabels[order.status]}
                    </span>
                  </div>
                  <div className="space-y-4 p-4">
                    <div className="flex flex-wrap justify-between gap-3">
                      <div>
                        <p className="font-bold text-gray-900">{order.customer_name}</p>
                        {order.customer_phone ? (
                          <a className="text-sm text-[#9B1B1E] hover:underline" href={`tel:${order.customer_phone}`}>
                            {order.customer_phone}
                          </a>
                        ) : (
                          <span className="text-sm text-gray-500">Tanpa nomor telepon</span>
                        )}
                      </div>
                      <div className="text-right">
                        <p className="text-xs text-gray-500">Pembayaran</p>
                        <p className="text-sm font-bold text-gray-800">{getPaymentLabel(order)}</p>
                        <p className={`text-xs font-bold ${order.payment_status === 'paid' ? 'text-emerald-700' : 'text-amber-700'}`}>
                          {order.payment_status === 'paid' ? 'Lunas' : 'Belum lunas'}
                        </p>
                      </div>
                    </div>

                    <ul className="space-y-2 border-y border-dashed border-gray-200 py-3">
                      {order.items.map((item) => (
                        <li key={item.id} className="flex justify-between gap-3 text-sm">
                          <span className="text-gray-700">
                            <strong>{item.quantity}×</strong> {item.productName}
                            {item.customNote && <span className="block pl-5 text-xs text-gray-500">Catatan: {item.customNote}</span>}
                          </span>
                          <span className="whitespace-nowrap font-semibold text-gray-800">Rp{formatCurrency(item.subtotal)}</span>
                        </li>
                      ))}
                    </ul>

                    {order.customer_note && (
                      <p className="rounded-lg bg-amber-50 p-3 text-sm text-amber-900">
                        <strong>Catatan pelanggan:</strong> {order.customer_note}
                      </p>
                    )}
                    <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
                      <p className="text-xs text-gray-500">
                        {order.handled_by_name ? `Ditangani ${order.handled_by_name}` : 'Belum ditangani staf'}
                      </p>
                      <div className="flex flex-wrap justify-end gap-2">
                        {order.payment_provider === 'manual' && order.payment_status !== 'paid' ? (
                          <button
                            type="button"
                            disabled={isWorking}
                            onClick={() => runOrderAction(order, 'payment', {}, 'pembayaran dikonfirmasi')}
                            className="rounded-xl bg-emerald-700 px-4 py-2.5 text-xs font-bold text-white hover:bg-emerald-800 disabled:cursor-wait disabled:opacity-60"
                          >
                            {isWorking ? 'Menyimpan...' : 'Konfirmasi pembayaran'}
                          </button>
                        ) : order.payment_status !== 'paid' ? (
                          <span className="self-center text-xs font-semibold text-amber-700">Menunggu pembayaran online</span>
                        ) : nextStatus ? (
                          <button
                            type="button"
                            disabled={isWorking}
                            onClick={() => runOrderAction(order, 'status', { status: nextStatus.value }, nextStatus.label.toLowerCase())}
                            className="rounded-xl bg-[#9B1B1E] px-4 py-2.5 text-xs font-bold text-white hover:bg-[#801417] disabled:cursor-wait disabled:opacity-60"
                          >
                            {isWorking ? 'Menyimpan...' : nextStatus.label}
                          </button>
                        ) : null}
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
}
