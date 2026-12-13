export default function Logout({ onBackToLogin }) {
  return (
    <div className="min-h-screen bg-[#FAF8F5] flex items-center justify-center p-4">
      <div className="w-full max-w-md bg-white rounded-3xl shadow-xl overflow-hidden border border-red-100 text-center p-8">
        <div className="w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-4">
          <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M5 13l4 4L19 7" />
          </svg>
        </div>

        <h1 className="text-2xl font-black text-gray-900">
          Berhasil <span className="text-[#9B1B1E]">Logout</span>
        </h1>
        <p className="text-sm text-gray-500 mt-2">
          Sesi admin Jajan Times Anda telah berakhir dengan aman. Terima kasih atas kerja kerasnya hari ini!
        </p>

        <div className="mt-6 space-y-3">
          <button
            onClick={onBackToLogin}
            className="w-full py-3 px-4 bg-[#9B1B1E] hover:bg-[#801417] text-white font-bold rounded-xl shadow-md transition"
          >
            Masuk Kembali ke Dashboard
          </button>
          <a
            href="/"
            className="block w-full py-3 px-4 bg-gray-100 hover:bg-gray-200 text-gray-700 font-bold rounded-xl text-sm transition"
          >
            ← Kembali ke Katalog Toko
          </a>
        </div>
      </div>
    </div>
  );
}