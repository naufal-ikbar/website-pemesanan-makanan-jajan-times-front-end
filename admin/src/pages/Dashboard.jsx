export default function Dashboard({ user, onLogout }) {
  return (
    <div className="min-h-screen bg-[#FAF8F5]">
      <header className="bg-[#9B1B1E] px-6 py-4 text-white shadow-md">
        <div className="mx-auto flex max-w-5xl items-center justify-between">
          <h1 className="text-xl font-black">
            JAJAN <span className="text-[#FBBF24]">TIMES</span>
          </h1>
          <button
            type="button"
            onClick={onLogout}
            className="rounded-lg border border-white/40 px-4 py-2 text-sm font-bold hover:bg-white/10"
          >
            Keluar
          </button>
        </div>
      </header>

      <main className="mx-auto max-w-5xl p-6">
        <div className="rounded-2xl border border-red-100 bg-white p-8 shadow-sm">
          <p className="text-sm font-bold uppercase tracking-wider text-[#9B1B1E]">
            Dashboard {user.role}
          </p>
          <h2 className="mt-2 text-3xl font-black text-gray-900">
            Selamat datang, {user.name || user.username}
          </h2>
          <p className="mt-2 text-gray-600">
            Halaman dashboard {user.role} berhasil dimuat.
          </p>
        </div>
      </main>
    </div>
  );
}
