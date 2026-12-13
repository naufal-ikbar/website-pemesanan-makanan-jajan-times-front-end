import { useState } from 'react';

export default function Login({ onLoginSuccess }) {
    // 1. State form & autentikasi
    const [role, setRole] = useState('admin'); // 'admin' atau 'kasir'
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const [errorMessage, setErrorMessage] = useState('');

    // 2. Fungsi submit login
    const handleSubmit = async (e) => {
        e.preventDefault();
        setErrorMessage('');

        // Validasi sederhana
        if (!username.trim() || !password.trim()) {
            setErrorMessage('Username dan password wajib diisi!');
            return;
        }

        setIsLoading(true);

        try {
            // Panggilan ke API Backend (sesuaikan dengan endpoint backend kamu nanti)
            /*
            const response = await fetch('/api/auth/login', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({ username, password, role }),
            });
            const data = await response.json();
            if (!response.ok) throw new Error(data.message || 'Login gagal');
            
            // Simpan token JWT ke localStorage
            localStorage.setItem('token', data.token);
            localStorage.setItem('user', JSON.stringify(data.user));
            */

            // Simulasi loading selama 1 detik untuk demo
            await new Promise((resolve) => setTimeout(resolve, 1000));

            // Simulasi loading selama 1 detik untuk demo await new Promise((resolve) => setTimeout(resolve, 1000));
            if (onLoginSuccess) {
                onLoginSuccess({ username, role });
            }
            // Contoh redirect jika menggunakan React Router:
            // navigate(role === 'admin' ? '/admin/orders/completed' : '/pos');

        } catch (err) {
            setErrorMessage(err.message || 'Terjadi kesalahan saat login.');
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-[#FAF8F5] flex items-center justify-center p-4">
            {/* Kartu Utama Login */}
            <div className="w-full max-w-md bg-white rounded-3xl shadow-xl overflow-hidden border border-red-100">

                {/* Header Kartu dengan Warna Khas Jajan Times */}
                <div className="bg-[#9B1B1E] px-8 py-8 text-center relative">
                    {/* Badge Dekoratif */}
                    <div className="inline-block bg-[#FBBF24] text-[#9B1B1E] font-black text-xs px-3 py-1 rounded-full uppercase tracking-wider mb-2 shadow-sm">
                        Portal Internal Toko
                    </div>
                    <h1 className="text-3xl font-black text-white tracking-wide">
                        JAJAN <span className="text-[#FBBF24]">TIMES</span>
                    </h1>
                    <p className="text-red-100 text-sm mt-1">
                        Masuk untuk mengelola operasional kasir & pesanan
                    </p>

                    {/* Hiasan Curve di Bawah Header */}
                    <div className="absolute -bottom-4 left-0 right-0 h-4 bg-white rounded-t-3xl"></div>
                </div>

                {/* Konten Form */}
                <div className="p-8 pt-4">

                    {/* Tab Pemilih Peran (Admin vs Kasir) */}
                    <div className="flex bg-gray-100 p-1.5 rounded-2xl mb-6">
                        <button
                            type="button"
                            onClick={() => { setRole('admin'); setErrorMessage(''); }}
                            className={`flex-1 py-2 text-sm font-bold rounded-xl transition-all duration-200 ${role === 'admin'
                                ? 'bg-[#9B1B1E] text-white shadow-md'
                                : 'text-gray-600 hover:text-[#9B1B1E]'
                                }`}
                        >
                            Admin Toko
                        </button>
                        <button
                            type="button"
                            onClick={() => { setRole('kasir'); setErrorMessage(''); }}
                            className={`flex-1 py-2 text-sm font-bold rounded-xl transition-all duration-200 ${role === 'kasir'
                                ? 'bg-[#9B1B1E] text-white shadow-md'
                                : 'text-gray-600 hover:text-[#9B1B1E]'
                                }`}
                        >
                            Kasir / Staf
                        </button>
                    </div>

                    {/* Notifikasi Error */}
                    {errorMessage && (
                        <div className="mb-4 p-3 bg-red-50 border-l-4 border-[#9B1B1E] text-red-700 text-sm rounded-r-lg flex items-center gap-2">
                            <svg className="w-5 h-5 shrink-0" fill="currentColor" viewBox="0 0 20 20">
                                <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                            </svg>
                            <span>{errorMessage}</span>
                        </div>
                    )}

                    {/* Form Input */}
                    <form onSubmit={handleSubmit} className="space-y-4">

                        {/* Input Username */}
                        <div>
                            <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1">
                                Username
                            </label>
                            <div className="relative">
                                <input
                                    type="text"
                                    value={username}
                                    onChange={(e) => setUsername(e.target.value)}
                                    placeholder={role === 'admin' ? 'misal: admin_jajan' : 'misal: kasir_1'}
                                    className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#9B1B1E] focus:border-transparent text-gray-800 text-sm transition"
                                    required
                                />
                            </div>
                        </div>

                        {/* Input Password */}
                        <div>
                            <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1">
                                Kata Sandi
                            </label>
                            <div className="relative">
                                <input
                                    type={showPassword ? 'text' : 'password'}
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    placeholder="••••••••"
                                    className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#9B1B1E] focus:border-transparent text-gray-800 text-sm pr-11 transition"
                                    required
                                />
                                {/* Tombol Toggle Show/Hide Password */}
                                <button
                                    type="button"
                                    onClick={() => setShowPassword(!showPassword)}
                                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 focus:outline-none"
                                >
                                    {showPassword ? (
                                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l18 18" />
                                        </svg>
                                    ) : (
                                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                                        </svg>
                                    )}
                                </button>
                            </div>
                        </div>

                        {/* Tombol Masuk */}
                        <button
                            type="submit"
                            disabled={isLoading}
                            className="w-full mt-2 py-3.5 px-4 bg-[#9B1B1E] hover:bg-[#801417] text-white font-bold rounded-xl shadow-lg shadow-red-900/20 active:scale-[0.99] transition duration-200 flex items-center justify-center gap-2 disabled:opacity-60"
                        >
                            {isLoading ? (
                                <>
                                    <svg className="animate-spin h-5 w-5 text-white" fill="none" viewBox="0 0 24 24">
                                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                    </svg>
                                    <span>Sedang Masuk...</span>
                                </>
                            ) : (
                                <span>Masuk Sekarang</span>
                            )}
                        </button>
                    </form>

                    {/* Footer Tambahan */}
                    <div className="mt-6 text-center">
                        <a
                            href="/"
                            className="text-xs text-gray-500 hover:text-[#9B1B1E] font-medium transition flex items-center justify-center gap-1"
                        >
                            <span>← Kembali ke Halaman Katalog</span>
                        </a>
                    </div>

                </div>
            </div>
        </div>
    );
}