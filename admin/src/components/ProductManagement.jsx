import { useCallback, useEffect, useMemo, useState } from 'react';
import ProductFilters from './product-management/ProductFilters';
import ProductForm from './product-management/ProductForm';
import ProductTable from './product-management/ProductTable';

const API_URL = 'http://localhost:3000/api/products';

async function requestProducts(path = '', options = {}, onAuthExpired) {
  const token = localStorage.getItem('jajan_times_token');
  const response = await fetch(`${API_URL}${path}`, {
    ...options,
    headers: {
      ...(options.body ? { 'Content-Type': 'application/json' } : {}),
      ...(options.headers || {}),
      ...(token && options.method ? { Authorization: `Bearer ${token}` } : {}),
    },
  });
  const data = await response.json();

  if (response.status === 401) {
    onAuthExpired?.('Sesi login sudah tidak berlaku. Silakan masuk kembali untuk melanjutkan.');
    throw new Error('Sesi login sudah tidak berlaku. Silakan masuk kembali untuk melanjutkan.');
  }

  if (!response.ok || !data.success) {
    throw new Error(data.message || 'Permintaan produk gagal diproses');
  }

  return data;
}

async function fetchProductData() {
  const [productData, categoryData] = await Promise.all([
    requestProducts(),
    requestProducts('/categories'),
  ]);
  return {
    products: productData.products,
    categories: categoryData.categories,
  };
}

export default function ProductManagement({ user, onAuthExpired }) {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [successMessage, setSuccessMessage] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [productionFilter, setProductionFilter] = useState('all');
  const [availabilityFilter, setAvailabilityFilter] = useState('all');
  const [editingProduct, setEditingProduct] = useState(null);
  const [isCreating, setIsCreating] = useState(false);
  const [pendingDelete, setPendingDelete] = useState(null);
  const canManageProducts = user?.role === 'admin';

  const loadData = useCallback(async () => {
    setIsLoading(true);
    setErrorMessage('');
    try {
      const data = await fetchProductData();
      setProducts(data.products);
      setCategories(data.categories);
    } catch (error) {
      setErrorMessage(error.message || 'Gagal memuat data produk');
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    let isCurrent = true;

    fetchProductData()
      .then((data) => {
        if (!isCurrent) return;
        setProducts(data.products);
        setCategories(data.categories);
      })
      .catch((error) => {
        if (isCurrent) setErrorMessage(error.message || 'Gagal memuat data produk');
      })
      .finally(() => {
        if (isCurrent) setIsLoading(false);
      });

    return () => {
      isCurrent = false;
    };
  }, []);

  useEffect(() => {
    if (!successMessage) return undefined;

    const timeoutId = window.setTimeout(() => setSuccessMessage(''), 4000);
    return () => window.clearTimeout(timeoutId);
  }, [successMessage]);

  const filteredProducts = useMemo(() => {
    const normalizedSearch = searchTerm.trim().toLocaleLowerCase('id');
    return products.filter((product) => {
      const matchesSearch = [
        product.name,
        product.description || '',
        product.category_name || '',
      ].some((value) => value.toLocaleLowerCase('id').includes(normalizedSearch));
      const matchesCategory = categoryFilter === 'all' || String(product.category_id) === categoryFilter;
      const matchesProduction = productionFilter === 'all' || product.production_type === productionFilter;
      const matchesAvailability = availabilityFilter === 'all'
        || String(product.is_available) === availabilityFilter;
      return matchesSearch && matchesCategory && matchesProduction && matchesAvailability;
    });
  }, [products, searchTerm, categoryFilter, productionFilter, availabilityFilter]);

  const saveProduct = async (form) => {
    setIsSaving(true);
    setErrorMessage('');
    setSuccessMessage('');
    const isEditing = Boolean(editingProduct);
    try {
      const path = editingProduct ? `/${editingProduct.id}` : '';
      await requestProducts(path, {
        method: editingProduct ? 'PUT' : 'POST',
        body: JSON.stringify(form),
      }, onAuthExpired);
      setEditingProduct(null);
      setIsCreating(false);
      setSuccessMessage(isEditing ? 'Produk berhasil diperbarui.' : 'Produk berhasil ditambahkan.');
      await loadData();
    } catch (error) {
      setErrorMessage(error.message || 'Gagal menyimpan produk');
    } finally {
      setIsSaving(false);
    }
  };

  const deleteProduct = async () => {
    if (!pendingDelete) return;
    setErrorMessage('');
    setSuccessMessage('');
    setIsDeleting(true);
    try {
      await requestProducts(`/${pendingDelete.id}`, { method: 'DELETE' }, onAuthExpired);
      setPendingDelete(null);
      setSuccessMessage('Produk berhasil dihapus.');
      await loadData();
    } catch (error) {
      setErrorMessage(error.message || 'Gagal menghapus produk');
    } finally {
      setIsDeleting(false);
    }
  };

  return (
    <section className="min-w-0 space-y-5">
      {successMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed right-4 top-4 z-[80] flex w-[calc(100%-2rem)] max-w-sm items-center gap-3 rounded-2xl border border-green-200 bg-white p-4 text-sm text-gray-800 shadow-xl shadow-green-950/10 sm:right-6 sm:top-6"
        >
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-green-100 text-lg font-black text-green-700" aria-hidden="true">
            ✓
          </span>
          <p className="flex-1 font-semibold">{successMessage}</p>
          <button
            type="button"
            onClick={() => setSuccessMessage('')}
            className="rounded-lg px-2 py-1 text-lg leading-none text-gray-400 hover:bg-gray-100 hover:text-gray-700"
            aria-label="Tutup notifikasi"
          >
            &times;
          </button>
        </div>
      )}

      <div className="flex flex-col justify-between gap-3 rounded-2xl border border-gray-200 bg-white p-4 shadow-sm sm:flex-row sm:items-center sm:p-5">
        <div>
          <h2 className="text-lg font-black text-gray-900">Daftar Produk</h2>
          <p className="mt-1 text-sm text-gray-500">
            {products.length} produk terdaftar · {filteredProducts.length} ditampilkan
          </p>
        </div>
        {canManageProducts && (
          <button
            type="button"
            onClick={() => setIsCreating(true)}
            className="rounded-xl bg-[#9B1B1E] px-4 py-2.5 text-sm font-bold text-white shadow-sm hover:bg-[#7f1518]"
          >
            + Tambah Produk
          </button>
        )}
      </div>

      <ProductFilters
        categories={categories}
        searchTerm={searchTerm}
        onSearchChange={setSearchTerm}
        categoryFilter={categoryFilter}
        onCategoryChange={setCategoryFilter}
        productionFilter={productionFilter}
        onProductionChange={setProductionFilter}
        availabilityFilter={availabilityFilter}
        onAvailabilityChange={setAvailabilityFilter}
      />

      {errorMessage && (
        <div role="alert" className="flex flex-col justify-between gap-2 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800 sm:flex-row sm:items-center">
          <p>{errorMessage}</p>
          <button
            type="button"
            onClick={loadData}
            className="self-start font-bold underline sm:self-auto"
          >
            Coba lagi
          </button>
        </div>
      )}

      <ProductTable
        products={products}
        filteredProducts={filteredProducts}
        isLoading={isLoading}
        canManageProducts={canManageProducts}
        onEdit={setEditingProduct}
        onDelete={setPendingDelete}
      />

      {pendingDelete && (
        <div
          className="fixed inset-0 z-[60] flex items-center justify-center bg-gray-950/55 p-4 backdrop-blur-sm"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget && !isDeleting) setPendingDelete(null);
          }}
        >
          <section
            role="dialog"
            aria-modal="true"
            aria-labelledby="delete-product-title"
            aria-describedby="delete-product-description"
            className="w-full max-w-md rounded-3xl bg-white p-6 text-center shadow-2xl sm:p-8"
          >
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-red-50 text-red-600">
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                className="h-8 w-8"
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M3 6h18m-2 0-.9 14H5.9L5 6m4 0V4h6v2m-5 4v6m4-6v6" />
              </svg>
            </div>
            <h2 id="delete-product-title" className="mt-5 text-xl font-black text-gray-900">
              Hapus produk?
            </h2>
            <p id="delete-product-description" className="mt-2 text-sm leading-6 text-gray-600">
              Produk <span className="font-bold text-gray-900">“{pendingDelete.name}”</span> akan dihapus
              dari daftar. Tindakan ini tidak dapat dibatalkan.
            </p>
            <div className="mt-7 flex flex-col-reverse gap-3 sm:flex-row sm:justify-center">
              <button
                type="button"
                onClick={() => setPendingDelete(null)}
                disabled={isDeleting}
                className="rounded-xl border border-gray-300 px-5 py-2.5 text-sm font-bold text-gray-700 transition hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-50"
              >
                Batal
              </button>
              <button
                type="button"
                onClick={deleteProduct}
                disabled={isDeleting}
                className="rounded-xl bg-red-600 px-5 py-2.5 text-sm font-bold text-white shadow-sm transition hover:bg-red-700 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {isDeleting ? 'Menghapus...' : 'Ya, hapus produk'}
              </button>
            </div>
          </section>
        </div>
      )}

      {(isCreating || editingProduct) && (
        <ProductForm
          product={editingProduct}
          categories={categories}
          onClose={() => {
            setIsCreating(false);
            setEditingProduct(null);
          }}
          onSave={saveProduct}
          isSaving={isSaving}
        />
      )}
    </section>
  );
}
