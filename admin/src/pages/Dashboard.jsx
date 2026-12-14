import { useState } from 'react';
import CategoryManagement from '../components/CategoryManagement';
import CompletedOrders from '../components/CompletedOrders';
import ProductManagement from '../components/ProductManagement';
import Sidebar from '../components/Sidebar';
import StockManagement from '../components/StockManagement';

const menuPages = {
  dashboard: {
    title: 'Dashboard Keuangan',
    description: 'Sistem operasional UMKM Jajan Times',
  },
  pos: {
    title: 'Mesin Kasir (POS)',
    description: 'Sistem operasional UMKM Jajan Times',
  },
  active_orders: {
    title: 'Daftar Order Aktif',
    description: 'Sistem operasional UMKM Jajan Times',
  },
  completed_orders: {
    title: 'Daftar Order Selesai',
    description: 'Kelola riwayat transaksi dan cetak struk penjualan harian',
  },
  products: {
    title: 'Kelola Menu Produk',
    description: 'Tambah dan atur informasi produk.',
  },
  stocks: {
    title: 'Kelola Stok',
    description: 'Pantau dan perbarui jumlah stok produk.',
  },
  categories: {
    title: 'Kelola Kategori',
    description: 'Tambah, ubah, dan hapus kategori produk.',
  },
};

export default function Dashboard({ user, onLogout }) {
  const [activeMenu, setActiveMenu] = useState('completed_orders');
  const currentPage = menuPages[activeMenu] ?? menuPages.completed_orders;

  return (
    <div className="flex min-h-screen flex-col bg-[#FAF8F5] md:flex-row">
      <Sidebar
        activeMenu={activeMenu}
        setActiveMenu={setActiveMenu}
        onLogout={onLogout}
        adminName={user?.username || user?.name || 'Admin Jajan'}
        role={user?.role === 'admin' ? 'Admin Toko' : 'Kasir Toko'}
      />

      <main className="min-w-0 flex-1 p-3 sm:p-5 lg:overflow-y-auto lg:p-8">
        <div className="mb-5 sm:mb-6">
          <h1 className="text-xl font-black text-gray-900 sm:text-2xl">{currentPage.title}</h1>
          <p className="mt-0.5 text-sm text-gray-500">{currentPage.description}</p>
        </div>

        {activeMenu === 'completed_orders' ? (
          <CompletedOrders />
        ) : activeMenu === 'products' ? (
          <ProductManagement user={user} onAuthExpired={onLogout} />
        ) : activeMenu === 'stocks' ? (
          <StockManagement onAuthExpired={onLogout} />
        ) : activeMenu === 'categories' ? (
          <CategoryManagement onAuthExpired={onLogout} />
        ) : (
          <div className="rounded-2xl border border-gray-200 bg-white p-6 text-center text-gray-400 sm:p-12">
            <span className="text-4xl" aria-hidden="true">🛠️</span>
            <p className="mt-2 text-sm font-semibold">
              Halaman ini sedang dikerjakan oleh partner tim (Naufal / DS).
            </p>
          </div>
        )}
      </main>
    </div>
  );
}
