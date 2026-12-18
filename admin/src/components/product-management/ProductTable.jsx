const formatCurrency = new Intl.NumberFormat('id-ID', {
  style: 'currency',
  currency: 'IDR',
  maximumFractionDigits: 2,
});

export default function ProductTable({
  products,
  filteredProducts,
  isLoading,
  canManageProducts,
  onEdit,
  onDelete,
}) {
  return (
    <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm">
      {isLoading ? (
        <p className="p-10 text-center text-sm font-medium text-gray-500">Memuat produk...</p>
      ) : filteredProducts.length === 0 ? (
        <div className="p-10 text-center">
          <p className="font-bold text-gray-700">
            {products.length === 0 ? 'Belum ada produk.' : 'Produk tidak ditemukan.'}
          </p>
          <p className="mt-1 text-sm text-gray-500">
            {products.length === 0
              ? 'Tambahkan produk untuk mulai mengelola menu.'
              : 'Ubah kata pencarian atau filter.'}
          </p>
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full min-w-220 text-left text-sm">
            <thead className="bg-gray-50 text-[11px] uppercase tracking-wider text-gray-500">
              <tr>
                <th className="px-5 py-3 font-bold">Nama Produk</th>
                <th className="px-5 py-3 font-bold">Deskripsi</th>
                <th className="px-5 py-3 font-bold">Kategori</th>
                <th className="px-5 py-3 font-bold">Harga</th>
                <th className="px-5 py-3 font-bold">Produksi</th>
                <th className="px-5 py-3 font-bold">Ketersediaan</th>
                {canManageProducts && <th className="px-5 py-3 text-right font-bold">Aksi</th>}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {filteredProducts.map((product) => (
                <tr key={product.id} className="hover:bg-red-50/20">
                  <td className="px-5 py-3.5">
                    <div className="flex items-center gap-3">
                      {product.image ? (
                        <img
                          src={product.image}
                          alt=""
                          className="h-auto w-16 shrink-0 rounded-lg border border-gray-100 object-cover"
                        />
                      ) : (
                        <span
                          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-amber-50 text-lg"
                          aria-hidden="true"
                        >
                          🍽️
                        </span>
                      )}
                      <div className="min-w-0">
                        <p className="truncate font-bold text-gray-900" title={product.name}>
                          {product.name}
                        </p>
                        {product.is_customizable && (
                          <span className="mt-1 inline-block rounded bg-blue-50 px-1.5 py-0.5 text-[10px] font-bold text-blue-700">
                            Dapat dikustomisasi
                          </span>
                        )}
                      </div>
                    </div>
                  </td>
                  <td className="max-w-[12rem] px-5 py-3.5 text-gray-600">
                    <p className="whitespace-normal wrap-break-word">
                      {product.description || 'Tanpa deskripsi'}
                    </p>
                  </td>
                  <td className="px-5 py-3.5 text-gray-600">{product.category_name}</td>
                  <td className="px-5 py-3.5 font-bold text-gray-900">
                    {!product.is_available && Number(product.price) === 0
                      ? 'Belum diatur'
                      : formatCurrency.format(Number(product.price))}
                  </td>
                  <td className="px-5 py-3.5 text-gray-600 ">
                    {product.production_type === 'ready' ? 'Siap tersedia' : 'Berdasarkan pesanan'}
                  </td>
                  <td className="px-5 py-3.5">
                    <span
                      className={`whitespace-nowrap rounded-full px-2.5 py-1 text-xs font-bold ${
                        product.is_available
                          ? 'bg-green-100 text-green-800'
                          : 'bg-gray-100 text-gray-600'
                      }`}
                    >
                      {product.is_available ? 'Tersedia' : 'Tidak tersedia'}
                    </span>
                  </td>
                  {canManageProducts && (
                    <td className="px-5 py-3.5 text-right">
                      <div className="inline-flex gap-2">
                        <button
                          type="button"
                          onClick={() => onEdit(product)}
                          className="rounded-lg border border-gray-200 px-3 py-1.5 text-xs font-bold text-gray-700 hover:border-[#9B1B1E] hover:text-[#9B1B1E]"
                        >
                          Ubah
                        </button>
                        <button
                          type="button"
                          onClick={() => onDelete(product)}
                          className="rounded-lg border border-red-100 px-3 py-1.5 text-xs font-bold text-red-700 hover:bg-red-50"
                        >
                          Hapus
                        </button>
                      </div>
                    </td>
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
