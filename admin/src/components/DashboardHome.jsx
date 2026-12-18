import { useCallback, useEffect, useState } from 'react';
import { requestOrders } from '../services/orderApi';
import { requestProducts } from '../services/productApi';

const ACTIVE_STATUSES = new Set(['pending', 'confirmed', 'processing', 'ready']);
const STATUS_LABELS = {
  pending: 'Menunggu',
  confirmed: 'Dikonfirmasi',
  processing: 'Diproses',
  ready: 'Siap diambil',
  completed: 'Selesai',
  cancelled: 'Dibatalkan',
};

const formatCurrency = (value) =>
  new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    maximumFractionDigits: 0,
  }).format(Number(value) || 0);

const formatTime = (value) =>
  value
    ? new Intl.DateTimeFormat('id-ID', { hour: '2-digit', minute: '2-digit' }).format(new Date(value))
    : '-';

const isSameDay = (first, second) =>
  first.getFullYear() === second.getFullYear()
  && first.getMonth() === second.getMonth()
  && first.getDate() === second.getDate();

function createWeekDays() {
  const today = new Date();
  return Array.from({ length: 7 }, (_, index) => {
    const date = new Date(today);
    date.setDate(today.getDate() - (6 - index));
    date.setHours(0, 0, 0, 0);
    return date;
  });
}

function SummaryCard({ label, value, detail, icon, tone }) {
  const tones = {
    red: 'bg-red-50 text-[#9B1B1E]',
    amber: 'bg-amber-50 text-amber-700',
    green: 'bg-emerald-50 text-emerald-700',
    blue: 'bg-blue-50 text-blue-700',
  };

  return (
    <article className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-sm font-semibold text-gray-500">{label}</p>
          <p className="mt-3 text-2xl font-black tracking-tight text-gray-900 sm:text-3xl">{value}</p>
        </div>
        <span className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${tones[tone]}`}>
          {icon}
        </span>
      </div>
      <p className="mt-3 text-xs font-medium text-gray-400">{detail}</p>
    </article>
  );
}

function StatIcon({ children }) {
  return (
    <svg
      className="h-5 w-5"
      fill="none"
      stroke="currentColor"
      viewBox="0 0 24 24"
      aria-hidden="true"
    >
      {children}
    </svg>
  );
}

function DashboardHome({ adminName, canManageStock, onNavigate, onAuthExpired }) {
  const [orders, setOrders] = useState([]);
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [stocks, setStocks] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState('');

  const loadDashboard = useCallback(async () => {
    setIsLoading(true);
    setErrorMessage('');
    try {
      const [orderData, productData, categoryData, stockData] = await Promise.all([
        requestOrders('', {}, onAuthExpired),
        requestProducts('', {}, onAuthExpired),
        requestProducts('/categories', {}, onAuthExpired),
        requestProducts('/stocks', {}, onAuthExpired),
      ]);
      setOrders(orderData.orders);
      setProducts(productData.products);
      setCategories(categoryData.categories);
      setStocks(stockData.stocks);
    } catch (error) {
      setErrorMessage(error.message || 'Gagal memuat ringkasan dashboard.');
    } finally {
      setIsLoading(false);
    }
  }, [onAuthExpired]);

  useEffect(() => {
    let isCurrent = true;
    Promise.all([
      requestOrders('', {}, onAuthExpired),
      requestProducts('', {}, onAuthExpired),
      requestProducts('/categories', {}, onAuthExpired),
      requestProducts('/stocks', {}, onAuthExpired),
    ])
      .then(([orderData, productData, categoryData, stockData]) => {
        if (!isCurrent) return;
        setOrders(orderData.orders);
        setProducts(productData.products);
        setCategories(categoryData.categories);
        setStocks(stockData.stocks);
      })
      .catch((error) => {
        if (isCurrent) setErrorMessage(error.message || 'Gagal memuat ringkasan dashboard.');
      })
      .finally(() => {
        if (isCurrent) setIsLoading(false);
      });

    return () => {
      isCurrent = false;
    };
  }, [onAuthExpired]);

  const today = new Date();
  const todayOrders = orders.filter(
    (order) => isSameDay(new Date(order.created_at), today),
  );
  const completedOrdersToday = orders.filter(
    (order) => order.status === 'completed'
      && order.completed_at
      && isSameDay(new Date(order.completed_at), today),
  );
  const activeOrders = orders.filter((order) => ACTIVE_STATUSES.has(order.status));
  const todayRevenue = completedOrdersToday.reduce(
    (total, order) => total + Number(order.total_amount),
    0,
  );
  const availableProducts = products.filter((product) => product.is_available).length;
  const outOfStock = stocks.filter((stock) => Number(stock.quantity) <= 0);
  const weekDays = createWeekDays();
  const weeklySales = weekDays.map((date) => {
    const amount = orders.reduce((total, order) => {
      if (order.status !== 'completed' || !order.completed_at) return total;
      return isSameDay(new Date(order.completed_at), date)
        ? total + Number(order.total_amount)
        : total;
    }, 0);
    return {
      date,
      amount,
      label: new Intl.DateTimeFormat('id-ID', { weekday: 'short' }).format(date),
    };
  });
  const maxDailySales = Math.max(...weeklySales.map((day) => day.amount), 1);
  const recentOrders = orders.slice(0, 5);
  const displayDate = new Intl.DateTimeFormat('id-ID', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(today);

  if (isLoading) {
    return (
      <div className="space-y-5" aria-live="polite">
        <div className="h-44 animate-pulse rounded-3xl bg-[#9B1B1E]/10" />
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {Array.from({ length: 4 }, (_, index) => (
            <div key={index} className="h-36 animate-pulse rounded-2xl bg-white shadow-sm" />
          ))}
        </div>
        <p className="text-center text-sm font-medium text-gray-500">Menyiapkan ringkasan toko...</p>
      </div>
    );
  }

  if (errorMessage) {
    return (
      <div className="rounded-2xl border border-red-200 bg-white p-6 text-center shadow-sm sm:p-10">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-red-50 text-xl text-red-600" aria-hidden="true">
          !
        </div>
        <p role="alert" className="mt-3 text-sm font-semibold text-red-800">{errorMessage}</p>
        <button
          type="button"
          onClick={loadDashboard}
          className="mt-4 rounded-xl bg-[#9B1B1E] px-4 py-2.5 text-sm font-bold text-white hover:bg-[#7f1518]"
        >
          Coba lagi
        </button>
      </div>
    );
  }

  return (
    <section className="space-y-5 sm:space-y-6">
      <div className="relative isolate overflow-hidden rounded-3xl bg-gradient-to-br from-[#7f1518] via-[#9B1B1E] to-[#bd3430] p-5 text-white shadow-lg shadow-red-950/10 sm:p-8">
        <div className="absolute -right-10 -top-20 -z-10 h-64 w-64 rounded-full border-[32px] border-white/5" />
        <div className="absolute -bottom-24 right-1/4 -z-10 h-48 w-48 rounded-full bg-[#FBBF24]/10 blur-2xl" />
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1.5 text-xs font-bold text-red-50 ring-1 ring-white/15">
              <span className="h-2 w-2 rounded-full bg-emerald-300" />
              Ringkasan toko
            </span>
            <h2 className="mt-4 text-2xl font-black tracking-tight sm:text-3xl">
              Selamat datang, {adminName}!
            </h2>
            <p className="mt-2 max-w-xl text-sm leading-6 text-red-100 sm:text-base">
              Pantau aktivitas dan performa Jajan Times dalam satu tempat. Semoga harimu lancar!
            </p>
          </div>
          <div className="flex shrink-0 items-center gap-3 rounded-2xl bg-white/10 px-4 py-3 ring-1 ring-white/10">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#FBBF24] text-[#7f1518]">
              <StatIcon>
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </StatIcon>
            </span>
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-wider text-red-100">Hari ini</p>
              <p className="text-sm font-bold capitalize">{displayDate}</p>
            </div>
          </div>
        </div>
        <div className="mt-6 flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => onNavigate('pos')}
            className="rounded-xl bg-[#FBBF24] px-4 py-2.5 text-sm font-extrabold text-[#651214] shadow-sm transition hover:bg-amber-300"
          >
            + Catat order
          </button>
          <button
            type="button"
            onClick={() => onNavigate('active_orders')}
            className="rounded-xl border border-white/25 bg-white/10 px-4 py-2.5 text-sm font-bold text-white transition hover:bg-white/20"
          >
            Lihat order aktif
          </button>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <SummaryCard
          label="Total order"
          value={orders.length.toLocaleString('id-ID')}
          detail={`${todayOrders.length} order dibuat hari ini`}
          tone="red"
          icon={<StatIcon><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" /></StatIcon>}
        />
        <SummaryCard
          label="Produk tersedia"
          value={availableProducts.toLocaleString('id-ID')}
          detail={`Dari ${products.length} produk terdaftar`}
          tone="amber"
          icon={<StatIcon><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" /></StatIcon>}
        />
        <SummaryCard
          label="Pendapatan hari ini"
          value={formatCurrency(todayRevenue)}
          detail={`${completedOrdersToday.length} order selesai hari ini`}
          tone="green"
          icon={<StatIcon><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></StatIcon>}
        />
        <SummaryCard
          label="Order aktif"
          value={activeOrders.length.toLocaleString('id-ID')}
          detail="Menunggu hingga siap diambil"
          tone="blue"
          icon={<StatIcon><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></StatIcon>}
        />
      </div>

      <div className="grid gap-5 xl:grid-cols-[minmax(0,1.6fr)_minmax(280px,0.9fr)]">
        <section className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm sm:p-6">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <h3 className="text-base font-black text-gray-900">Tren penjualan</h3>
              <p className="mt-1 text-sm text-gray-500">Pendapatan dari order yang selesai · 7 hari terakhir</p>
            </div>
            <span className="rounded-lg bg-red-50 px-3 py-1.5 text-xs font-bold text-[#9B1B1E]">
              {formatCurrency(weeklySales.reduce((sum, day) => sum + day.amount, 0))}
            </span>
          </div>
          <div className="mt-7 flex h-44 items-end gap-2 sm:gap-4" aria-label="Grafik penjualan tujuh hari terakhir">
            {weeklySales.map((day) => {
              const isToday = isSameDay(day.date, today);
              const height = day.amount > 0 ? Math.max((day.amount / maxDailySales) * 100, 8) : 4;
              return (
                <div key={day.date.toISOString()} className="flex h-full flex-1 flex-col items-center justify-end gap-2">
                  <div className="flex h-full w-full items-end justify-center">
                    <div
                      title={`${day.label}: ${formatCurrency(day.amount)}`}
                      className={`w-full max-w-12 rounded-t-lg transition-all ${isToday ? 'bg-[#9B1B1E]' : 'bg-amber-300'}`}
                      style={{ height: `${height}%` }}
                    />
                  </div>
                  <span className={`text-[11px] font-bold capitalize ${isToday ? 'text-[#9B1B1E]' : 'text-gray-400'}`}>
                    {day.label}
                  </span>
                </div>
              );
            })}
          </div>
          {weeklySales.every((day) => day.amount === 0) && (
            <p className="mt-2 text-center text-xs text-gray-400">Belum ada order selesai dalam 7 hari terakhir.</p>
          )}
        </section>

        <section className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm sm:p-6">
          <div className="flex items-start justify-between gap-3">
            <div>
              <h3 className="text-base font-black text-gray-900">Ringkasan operasional</h3>
              <p className="mt-1 text-sm text-gray-500">Kondisi produk dan pesanan</p>
            </div>
            <span className="rounded-xl bg-amber-50 p-2.5 text-amber-700" aria-hidden="true">✦</span>
          </div>
          <div className="mt-5 space-y-3">
            <div className="flex items-center justify-between rounded-xl bg-gray-50 px-4 py-3">
              <span className="text-sm font-semibold text-gray-600">Kategori produk</span>
              <span className="text-sm font-black text-gray-900">{categories.length}</span>
            </div>
            <div className="flex items-center justify-between rounded-xl bg-amber-50/70 px-4 py-3">
              <span className="text-sm font-semibold text-gray-600">Stok habis</span>
              <span className={`text-sm font-black ${outOfStock.length ? 'text-amber-700' : 'text-emerald-700'}`}>
                {outOfStock.length} produk
              </span>
            </div>
            <div className="flex items-center justify-between rounded-xl bg-red-50/70 px-4 py-3">
              <span className="text-sm font-semibold text-gray-600">Menunggu ditangani</span>
              <span className="text-sm font-black text-[#9B1B1E]">{activeOrders.length} order</span>
            </div>
          </div>
          {canManageStock && outOfStock.length > 0 && (
            <button
              type="button"
              onClick={() => onNavigate('stocks')}
              className="mt-4 flex w-full items-center justify-between rounded-xl border border-amber-200 px-4 py-3 text-left text-sm font-bold text-amber-800 transition hover:bg-amber-50"
            >
              Periksa stok produk
              <span aria-hidden="true">→</span>
            </button>
          )}
        </section>
      </div>

      <section className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-gray-100 px-5 py-4 sm:px-6">
          <div>
            <h3 className="text-base font-black text-gray-900">Order terbaru</h3>
            <p className="mt-1 text-sm text-gray-500">Aktivitas pesanan yang masuk ke toko</p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('active_orders')}
            className="text-sm font-bold text-[#9B1B1E] hover:text-[#7f1518]"
          >
            Lihat semua <span aria-hidden="true">→</span>
          </button>
        </div>
        {recentOrders.length ? (
          <div className="divide-y divide-gray-100">
            {recentOrders.map((order) => (
              <div key={order.id} className="flex flex-wrap items-center justify-between gap-3 px-5 py-4 sm:px-6">
                <div className="flex min-w-0 items-center gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-red-50 text-sm font-black text-[#9B1B1E]">
                    {order.customer_name?.charAt(0)?.toUpperCase() || 'P'}
                  </div>
                  <div className="min-w-0">
                    <p className="truncate text-sm font-bold text-gray-900">{order.customer_name}</p>
                    <p className="mt-0.5 truncate text-xs text-gray-400">
                      {order.order_number} · {formatTime(order.created_at)}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <span className="hidden text-sm font-bold text-gray-700 sm:inline">
                    {formatCurrency(order.total_amount)}
                  </span>
                  <span className={`rounded-full px-2.5 py-1 text-[11px] font-bold ${
                    order.status === 'completed'
                      ? 'bg-emerald-50 text-emerald-700'
                      : order.status === 'cancelled'
                        ? 'bg-gray-100 text-gray-500'
                        : 'bg-amber-50 text-amber-700'
                  }`}>
                    {STATUS_LABELS[order.status] || order.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="px-5 py-10 text-center">
            <span className="text-3xl" aria-hidden="true">🧾</span>
            <p className="mt-2 text-sm font-semibold text-gray-600">Belum ada order yang tercatat.</p>
            <button
              type="button"
              onClick={() => onNavigate('pos')}
              className="mt-3 text-sm font-bold text-[#9B1B1E] hover:underline"
            >
              Buat order pertama
            </button>
          </div>
        )}
      </section>
    </section>
  );
}

export default DashboardHome;
