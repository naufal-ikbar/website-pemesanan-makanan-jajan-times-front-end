import { useEffect, useMemo, useState } from 'react';
import { requestOrders } from '../services/orderApi';
import { requestProducts } from '../services/productApi';

const formatCurrency = (value) =>
  new Intl.NumberFormat('id-ID', { maximumFractionDigits: 2 }).format(Number(value) || 0);

export default function NewOrder({ onAuthExpired }) {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [cart, setCart] = useState({});
  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [customerName, setCustomerName] = useState('');
  const [phone, setPhone] = useState('');
  const [notes, setNotes] = useState('');
  const [paymentStatus, setPaymentStatus] = useState('paid');
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [successMessage, setSuccessMessage] = useState('');

  useEffect(() => {
    let isCurrent = true;
    Promise.all([requestProducts(), requestProducts('/categories')])
      .then(([productData, categoryData]) => {
        if (!isCurrent) return;
        setProducts(productData.products.filter((product) => product.is_available));
        setCategories(categoryData.categories);
      })
      .catch((error) => {
        if (isCurrent) setErrorMessage(error.message || 'Gagal memuat menu produk');
      })
      .finally(() => {
        if (isCurrent) setIsLoading(false);
      });

    return () => {
      isCurrent = false;
    };
  }, []);

  const filteredProducts = useMemo(() => {
    const query = searchTerm.trim().toLocaleLowerCase('id');
    return products.filter((product) => {
      const matchesSearch = `${product.name} ${product.category_name || ''}`
        .toLocaleLowerCase('id')
        .includes(query);
      const matchesCategory = categoryFilter === 'all'
        || String(product.category_id) === categoryFilter;
      return matchesSearch && matchesCategory;
    });
  }, [products, searchTerm, categoryFilter]);

  const cartItems = useMemo(
    () => Object.values(cart).map(({ product, quantity }) => ({
      product,
      quantity,
      subtotal: Number(product.price) * quantity,
    })),
    [cart],
  );
  const total = cartItems.reduce((sum, item) => sum + item.subtotal, 0);

  const addProduct = (product) => {
    setCart((currentCart) => {
      const currentItem = currentCart[product.id];
      if (currentItem && currentItem.quantity >= 99) return currentCart;
      return {
        ...currentCart,
        [product.id]: {
          product,
          quantity: (currentItem?.quantity || 0) + 1,
        },
      };
    });
  };

  const changeQuantity = (productId, amount) => {
    setCart((currentCart) => {
      const currentItem = currentCart[productId];
      if (!currentItem) return currentCart;
      const quantity = currentItem.quantity + amount;
      if (quantity <= 0) {
        const nextCart = { ...currentCart };
        delete nextCart[productId];
        return nextCart;
      }
      if (quantity > 99) return currentCart;
      return {
        ...currentCart,
        [productId]: { ...currentItem, quantity },
      };
    });
  };

  const submitOrder = async (event) => {
    event.preventDefault();
    if (cartItems.length === 0) {
      setErrorMessage('Pilih minimal satu produk untuk membuat order.');
      return;
    }

    setIsSaving(true);
    setErrorMessage('');
    setSuccessMessage('');
    try {
      const data = await requestOrders('/pos', {
        method: 'POST',
        body: JSON.stringify({
          customerName,
          phone,
          notes,
          paymentMethod: 'cash',
          paymentStatus,
          items: cartItems.map(({ product, quantity }) => ({
            productId: product.id,
            quantity,
          })),
        }),
      }, onAuthExpired);
      setSuccessMessage(
        `Order ${data.order.orderNumber} berhasil dicatat · Rp${formatCurrency(data.order.totalAmount)}`,
      );
      setCart({});
      setCustomerName('');
      setPhone('');
      setNotes('');
      setPaymentStatus('paid');
    } catch (error) {
      setErrorMessage(error.message || 'Gagal membuat order');
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="space-y-5">
      <section className="rounded-2xl border border-gray-200 bg-white p-4 shadow-sm sm:p-5">
        <div className="mb-4">
          <p className="text-xs font-bold uppercase tracking-wider text-gray-400">Order pelanggan di tempat</p>
          <h2 className="mt-1 text-lg font-black text-gray-900">Pilih menu dan catat pesanan</h2>
        </div>
        <div className="grid gap-3 md:grid-cols-[minmax(0,1fr)_220px]">
          <label>
            <span className="sr-only">Cari menu</span>
            <input
              type="search"
              value={searchTerm}
              onChange={(event) => setSearchTerm(event.target.value)}
              placeholder="Cari nama menu..."
              className="w-full rounded-xl border border-gray-300 px-4 py-2.5 text-sm focus:border-[#9B1B1E] focus:outline-none focus:ring-2 focus:ring-[#9B1B1E]/20"
            />
          </label>
          <label>
            <span className="sr-only">Filter kategori</span>
            <select
              value={categoryFilter}
              onChange={(event) => setCategoryFilter(event.target.value)}
              className="w-full rounded-xl border border-gray-300 bg-white px-3 py-2.5 text-sm text-gray-700 focus:border-[#9B1B1E] focus:outline-none focus:ring-2 focus:ring-[#9B1B1E]/20"
            >
              <option value="all">Semua kategori</option>
              {categories.map((category) => (
                <option key={category.id} value={category.id}>{category.name}</option>
              ))}
            </select>
          </label>
        </div>
      </section>

      {errorMessage && (
        <p role="alert" className="rounded-xl border border-red-200 bg-red-50 p-3 text-sm font-semibold text-red-800">
          {errorMessage}
        </p>
      )}
      {successMessage && (
        <p role="status" className="rounded-xl border border-green-200 bg-green-50 p-3 text-sm font-semibold text-green-800">
          {successMessage}
        </p>
      )}

      <div className="grid items-start gap-5 xl:grid-cols-[minmax(0,1fr)_360px]">
        <section aria-label="Daftar menu" className="min-w-0">
          {isLoading ? (
            <p className="rounded-xl bg-white py-12 text-center text-sm text-gray-500">Memuat menu...</p>
          ) : filteredProducts.length === 0 ? (
            <div className="rounded-xl border border-dashed border-gray-300 bg-white px-5 py-12 text-center">
              <p className="font-bold text-gray-700">Menu tidak ditemukan</p>
              <p className="mt-1 text-sm text-gray-500">Coba kata kunci atau kategori lain.</p>
            </div>
          ) : (
            <div className="grid gap-3 sm:grid-cols-2 2xl:grid-cols-3">
              {filteredProducts.map((product) => (
                <article key={product.id} className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm">
                  {product.image ? (
                    <img src={product.image} alt="" className="h-36 w-full object-cover" />
                  ) : (
                    <div className="flex h-24 items-center justify-center bg-[#FAF8F5] text-3xl" aria-hidden="true">🍽️</div>
                  )}
                  <div className="space-y-3 p-4">
                    <div>
                      <p className="text-xs font-semibold text-gray-400">{product.category_name || 'Menu'}</p>
                      <h3 className="mt-1 font-bold text-gray-900">{product.name}</h3>
                    </div>
                    <div className="flex items-center justify-between gap-2">
                      <p className="font-black text-[#9B1B1E]">Rp{formatCurrency(product.price)}</p>
                      <button
                        type="button"
                        onClick={() => addProduct(product)}
                        className="rounded-lg bg-[#9B1B1E] px-3 py-2 text-xs font-bold text-white hover:bg-[#801417]"
                      >
                        Tambah
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>

        <form onSubmit={submitOrder} className="space-y-4 rounded-2xl border border-gray-200 bg-white p-4 shadow-sm xl:sticky xl:top-4 sm:p-5">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-black text-gray-900">Ringkasan order</h2>
            <span className="rounded-full bg-[#FAF8F5] px-3 py-1 text-xs font-bold text-gray-600">
              {cartItems.reduce((sum, item) => sum + item.quantity, 0)} item
            </span>
          </div>

          {cartItems.length === 0 ? (
            <p className="rounded-xl border border-dashed border-gray-200 px-3 py-6 text-center text-sm text-gray-500">
              Belum ada menu dipilih.
            </p>
          ) : (
            <ul className="max-h-64 space-y-3 overflow-y-auto border-y border-dashed border-gray-200 py-3">
              {cartItems.map(({ product, quantity, subtotal }) => (
                <li key={product.id} className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <p className="truncate text-sm font-bold text-gray-800">{product.name}</p>
                    <p className="text-xs text-gray-500">Rp{formatCurrency(subtotal)}</p>
                  </div>
                  <div className="flex shrink-0 items-center gap-2">
                    <button
                      type="button"
                      onClick={() => changeQuantity(product.id, -1)}
                      aria-label={`Kurangi ${product.name}`}
                      className="h-7 w-7 rounded-lg border border-gray-200 font-bold text-gray-700 hover:bg-gray-50"
                    >−</button>
                    <span className="w-5 text-center text-sm font-bold">{quantity}</span>
                    <button
                      type="button"
                      onClick={() => changeQuantity(product.id, 1)}
                      aria-label={`Tambah ${product.name}`}
                      className="h-7 w-7 rounded-lg border border-gray-200 font-bold text-gray-700 hover:bg-gray-50"
                    >+</button>
                  </div>
                </li>
              ))}
            </ul>
          )}

          <div className="space-y-3">
            <label className="block">
              <span className="mb-1 block text-xs font-bold text-gray-600">Nama pelanggan <span className="font-normal text-gray-400">(opsional)</span></span>
              <input
                type="text"
                maxLength={150}
                value={customerName}
                onChange={(event) => setCustomerName(event.target.value)}
                placeholder="Pelanggan di Tempat"
                className="w-full rounded-xl border border-gray-300 px-3 py-2.5 text-sm focus:border-[#9B1B1E] focus:outline-none focus:ring-2 focus:ring-[#9B1B1E]/20"
              />
            </label>
            <label className="block">
              <span className="mb-1 block text-xs font-bold text-gray-600">Nomor telepon <span className="font-normal text-gray-400">(opsional)</span></span>
              <input
                type="tel"
                maxLength={20}
                value={phone}
                onChange={(event) => setPhone(event.target.value)}
                placeholder="08xxxxxxxxxx"
                className="w-full rounded-xl border border-gray-300 px-3 py-2.5 text-sm focus:border-[#9B1B1E] focus:outline-none focus:ring-2 focus:ring-[#9B1B1E]/20"
              />
            </label>
            <label className="block">
              <span className="mb-1 block text-xs font-bold text-gray-600">Catatan order <span className="font-normal text-gray-400">(opsional)</span></span>
              <textarea
                rows={2}
                maxLength={500}
                value={notes}
                onChange={(event) => setNotes(event.target.value)}
                placeholder="Contoh: tanpa sambal"
                className="w-full resize-y rounded-xl border border-gray-300 px-3 py-2.5 text-sm focus:border-[#9B1B1E] focus:outline-none focus:ring-2 focus:ring-[#9B1B1E]/20"
              />
            </label>
            <label className="block">
              <span className="mb-1 block text-xs font-bold text-gray-600">Pembayaran tunai</span>
              <select
                value={paymentStatus}
                onChange={(event) => setPaymentStatus(event.target.value)}
                className="w-full rounded-xl border border-gray-300 bg-white px-3 py-2.5 text-sm text-gray-700 focus:border-[#9B1B1E] focus:outline-none focus:ring-2 focus:ring-[#9B1B1E]/20"
              >
                <option value="paid">Sudah dibayar</option>
                <option value="unpaid">Belum dibayar</option>
              </select>
            </label>
          </div>

          <div className="flex items-center justify-between border-t border-gray-100 pt-4">
            <span className="text-sm font-bold text-gray-600">Total</span>
            <span className="text-xl font-black text-gray-900">Rp{formatCurrency(total)}</span>
          </div>
          <button
            type="submit"
            disabled={isLoading || isSaving || cartItems.length === 0}
            className="w-full rounded-xl bg-[#9B1B1E] px-4 py-3 text-sm font-black text-white hover:bg-[#801417] disabled:cursor-not-allowed disabled:opacity-50"
          >
            {isSaving ? 'Menyimpan order...' : 'Catat order'}
          </button>
        </form>
      </div>
    </div>
  );
}
