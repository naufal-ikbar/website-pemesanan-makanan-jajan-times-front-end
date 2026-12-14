export default function ProductFilters({
  categories,
  searchTerm,
  onSearchChange,
  categoryFilter,
  onCategoryChange,
  productionFilter,
  onProductionChange,
  availabilityFilter,
  onAvailabilityChange,
}) {
  return (
    <div className="grid gap-3 rounded-2xl border border-gray-200 bg-white p-3 shadow-sm sm:grid-cols-2 sm:p-4 xl:grid-cols-4">
      <label className="space-y-1 text-xs font-bold uppercase tracking-wide text-gray-500 xl:col-span-1">
        Cari produk
        <input
          type="search"
          value={searchTerm}
          onChange={(event) => onSearchChange(event.target.value)}
          placeholder="Nama atau deskripsi produk"
          className="w-full rounded-xl border border-gray-300 px-3 py-2.5 text-sm font-normal normal-case tracking-normal text-gray-800 outline-none placeholder:text-gray-400 focus:border-[#9B1B1E] focus:ring-2 focus:ring-red-100"
        />
      </label>
      <label className="space-y-1 text-xs font-bold uppercase tracking-wide text-gray-500">
        Kategori
        <select
          value={categoryFilter}
          onChange={(event) => onCategoryChange(event.target.value)}
          className="w-full rounded-xl border border-gray-300 bg-white px-3 py-2.5 text-sm font-normal normal-case tracking-normal text-gray-800 outline-none focus:border-[#9B1B1E] focus:ring-2 focus:ring-red-100"
        >
          <option value="all">Semua kategori</option>
          {categories.map((category) => (
            <option key={category.id} value={category.id}>{category.name}</option>
          ))}
        </select>
      </label>
      <label className="space-y-1 text-xs font-bold uppercase tracking-wide text-gray-500">
        Tipe produksi
        <select
          value={productionFilter}
          onChange={(event) => onProductionChange(event.target.value)}
          className="w-full rounded-xl border border-gray-300 bg-white px-3 py-2.5 text-sm font-normal normal-case tracking-normal text-gray-800 outline-none focus:border-[#9B1B1E] focus:ring-2 focus:ring-red-100"
        >
          <option value="all">Semua tipe</option>
          <option value="ready">Siap tersedia</option>
          <option value="by_order">Dibuat berdasarkan pesanan</option>
        </select>
      </label>
      <label className="space-y-1 text-xs font-bold uppercase tracking-wide text-gray-500">
        Ketersediaan
        <select
          value={availabilityFilter}
          onChange={(event) => onAvailabilityChange(event.target.value)}
          className="w-full rounded-xl border border-gray-300 bg-white px-3 py-2.5 text-sm font-normal normal-case tracking-normal text-gray-800 outline-none focus:border-[#9B1B1E] focus:ring-2 focus:ring-red-100"
        >
          <option value="all">Semua status</option>
          <option value="true">Tersedia</option>
          <option value="false">Tidak tersedia</option>
        </select>
      </label>
    </div>
  );
}
