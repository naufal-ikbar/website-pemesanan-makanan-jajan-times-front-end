import { useState } from 'react';
import Login from './pages/Login';
import Logout from './pages/Logout';
import Sidebar from './components/Sidebar';
import CompletedOrders from './components/CompletedOrders';

export default function App() {
  const [authStatus, setAuthStatus] = useState('login'); // 'login' | 'authenticated' | 'logout'
  const [currentUser, setCurrentUser] = useState(null);
  const [activeMenu, setActiveMenu] = useState('completed_orders');

  const handleLoginSuccess = (userData) => {
    setCurrentUser(userData);
    setAuthStatus('authenticated');
  };

  const handleLogout = () => {
    const confirmLogout = window.confirm('Apakah Anda yakin ingin keluar dari Admin Jajan Times?');
    if (confirmLogout) {
      setCurrentUser(null);
      localStorage.removeItem('token');
      setAuthStatus('logout');
    }
  };

  if (authStatus === 'login') {
    return <Login onLoginSuccess={handleLoginSuccess} />;
  }

  if (authStatus === 'logout') {
    return <Logout onBackToLogin={() => setAuthStatus('login')} />;
  }

  return (
    <div className="flex min-h-screen bg-[#FAF8F5]">
      <Sidebar
        activeMenu={activeMenu}
        setActiveMenu={setActiveMenu}
        onLogout={handleLogout}
        adminName={currentUser?.username || 'Admin Jajan'}
        role={currentUser?.role === 'admin' ? 'Admin Toko' : 'Kasir Toko'}
      />

      <main className="flex-1 p-8 overflow-y-auto">
        <div className="mb-6">
          <h1 className="text-2xl font-black text-gray-900">
            {activeMenu === 'completed_orders' && 'Daftar Order Selesai'}
            {activeMenu === 'dashboard' && 'Dashboard Keuangan'}
            {activeMenu === 'pos' && 'Mesin Kasir (POS)'}
            {activeMenu === 'active_orders' && 'Daftar Order Aktif'}
            {activeMenu === 'products' && 'Kelola Menu Produk'}
          </h1>
          <p className="text-gray-500 text-sm mt-0.5">
            {activeMenu === 'completed_orders'
              ? 'Kelola riwayat transaksi dan cetak struk penjualan harian'
              : 'Sistem operasional UMKM Jajan Times'}
          </p>
        </div>

        {activeMenu === 'completed_orders' ? (
          <CompletedOrders />
        ) : (
          <div className="p-12 bg-white rounded-2xl border border-gray-200 text-center text-gray-400">
            <span className="text-4xl">🛠️</span>
            <p className="mt-2 text-sm font-semibold">
              Halaman ini sedang dikerjakan oleh partner tim (Naufal / DS).
            </p>
          </div>
        )}
      </main>
    </div>
  );
}