import { useCallback, useEffect, useState } from 'react';
import { requestProducts } from '../services/productApi';

const formatDate = (value) =>
  value
    ? new Intl.DateTimeFormat('id-ID', { dateStyle: 'medium', timeStyle: 'short' }).format(
        new Date(value),
      )
    : 'Belum pernah diperbarui';

export default function StockManagement({ onAuthExpired }) {
  const [stocks, setStocks] = useState([]);
  const [quantities, setQuantities] = useState({});
  const [isLoading, setIsLoading] = useState(true);
  const [savingProductId, setSavingProductId] = useState(null);
  const [errorMessage, setErrorMessage] = useState('');
  const [successMessage, setSuccessMessage] = useState('');

  const loadStocks = useCallback(async () => {
    setIsLoading(true);
    setErrorMessage('');
    try {
      const data = await requestProducts('/stocks', {}, onAuthExpired);
      setStocks(data.stocks);
      setQuantities(
        Object.fromEntries(data.stocks.map((stock) => [stock.product_id, String(stock.quantity)])),
      );
    } catch (error) {
      setErrorMessage(error.message || 'Gagal memuat stok produk');
    } finally {
      setIsLoading(false);
    }
  }, [onAuthExpired]);

  useEffect(() => {
    let isCurrent = true;
    requestProducts('/stocks', {}, onAuthExpired)
      .then((data) => {
        if (!isCurrent) return;
        setStocks(data.stocks);
        setQuantities(
          Object.fromEntries(
            data.stocks.map((stock) => [stock.product_id, String(stock.quantity)]),
          ),
        );
      })
      .catch((error) => {
        if (isCurrent) setErrorMessage(error.message || 'Gagal memuat stok produk');
      })
      .finally(() => {
        if (isCurrent) setIsLoading(false);
      });

    return () => {
      isCurrent = false;
    };
  }, [onAuthExpired]);

  const saveStock = async (stock) => {
    const quantity = Number(quantities[stock.product_id]);
    if (!Number.isInteger(quantity) || quantity < 0) {
      setErrorMessage('Jumlah stok harus berupa bilangan bulat minimal 0.');
      return;
    }

    setSavingProductId(stock.product_id);
    setErrorMessage('');
    setSuccessMessage('');
    try {
      const data = await requestProducts(
        `/stocks/${stock.product_id}`,
        { method: 'PUT', body: JSON.stringify({ quantity }) },
        onAuthExpired,
      );
      setStocks((current) =>
        current.map((item) =>
          item.product_id === stock.product_id
            ? { ...item, quantity: data.stock.quantity, updated_at: data.stock.updated_at }
            : item,
        ),
      );
      setSuccessMessage(`Stok ${stock.product_name} berhasil diperbarui.`);
    } catch (error) {
      setErrorMessage(error.message || 'Gagal memperbarui stok produk');
    } finally {
      setSavingProductId(null);
    }
  };

  return (
    <section className="space-y-5">
      <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm sm:p-6">
        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
          <div>
            <h2 className="text-lg font-black text-gray-900">Stok Produk</h2>
            <p className="mt-1 text-sm text-gray-500">Atur jumlah stok untuk setiap produk.</p>
          </div>
          <button
            type="button"
            onClick={loadStocks}
            disabled={isLoading}
            className="rounded-xl border border-gray-300 px-4 py-2 text-sm font-bold text-gray-700 hover:bg-gray-50 disabled:opacity-50"
          >
            Muat ulang
          </button>
        </div>
      </div>

      {successMessage && (
        <div
          role="status"
          aria-live="polite"
          className="rounded-xl border border-green-200 bg-green-50 px-4 py-3 text-sm font-semibold text-green-800"
        >
          {successMessage}
        </div>
      )}
      {errorMessage && (
        <div
          role="alert"
          className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800"
        >
          {errorMessage}
        </div>
      )}

      <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm">
        {isLoading ? (
          <p className="p-10 text-center text-sm font-medium text-gray-500">
            Memuat stok produk...
          </p>
        ) : stocks.length === 0 ? (
          <p className="p-10 text-center text-sm font-medium text-gray-500">
            Belum ada produk untuk dikelola.
          </p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[36rem] text-left text-sm">
              <thead className="bg-gray-50 text-[11px] uppercase tracking-wider text-gray-500">
                <tr>
                  <th className="px-5 py-3 font-bold">Produk</th>
                  <th className="px-5 py-3 font-bold">Jumlah Stok</th>
                  <th className="px-5 py-3 font-bold">Terakhir Diperbarui</th>
                  <th className="px-5 py-3 text-right font-bold">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {stocks.map((stock) => (
                  <tr key={stock.product_id}>
                    <td className="px-5 py-4 font-bold text-gray-900">{stock.product_name}</td>
                    <td className="px-5 py-4">
                      <input
                        type="number"
                        min="0"
                        step="1"
                        inputMode="numeric"
                        value={quantities[stock.product_id] ?? ''}
                        onChange={(event) =>
                          setQuantities((current) => ({
                            ...current,
                            [stock.product_id]: event.target.value,
                          }))
                        }
                        aria-label={`Jumlah stok ${stock.product_name}`}
                        className="w-28 rounded-lg border border-gray-300 px-3 py-2 outline-none focus:border-[#9B1B1E] focus:ring-2 focus:ring-red-100"
                      />
                    </td>
                    <td className="px-5 py-4 text-gray-500">{formatDate(stock.updated_at)}</td>
                    <td className="px-5 py-4 text-right">
                      <button
                        type="button"
                        onClick={() => saveStock(stock)}
                        disabled={savingProductId === stock.product_id}
                        className="rounded-lg bg-[#9B1B1E] px-3 py-2 text-xs font-bold text-white hover:bg-[#7f1518] disabled:opacity-60"
                      >
                        {savingProductId === stock.product_id ? 'Menyimpan...' : 'Simpan'}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </section>
  );
}
