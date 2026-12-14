import { useCallback, useEffect, useMemo, useState } from 'react';
import ProductFilters from './product-management/ProductFilters';
import ProductForm from './product-management/ProductForm';
import ProductTable from './product-management/ProductTable';

const API_URL = 'http://localhost:3000/api/products';

async function requestProducts(path = '', options = {}) {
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

export default function ProductManagement({ user }) {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [productionFilter, setProductionFilter] = useState('all');
  const [availabilityFilter, setAvailabilityFilter] = useState('all');
  const [editingProduct, setEditingProduct] = useState(null);
  const [isCreating, setIsCreating] = useState(false);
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
    try {
      const path = editingProduct ? `/${editingProduct.id}` : '';
      await requestProducts(path, {
        method: editingProduct ? 'PUT' : 'POST',
        body: JSON.stringify(form),
      });
      setEditingProduct(null);
      setIsCreating(false);
      await loadData();
    } catch (error) {
      setErrorMessage(error.message || 'Gagal menyimpan produk');
    } finally {
      setIsSaving(false);
    }
  };

  const deleteProduct = async (product) => {
    if (!window.confirm(`Hapus produk "${product.name}"?`)) return;

    setErrorMessage('');
    try {
      await requestProducts(`/${product.id}`, { method: 'DELETE' });
      await loadData();
    } catch (error) {
      setErrorMessage(error.message || 'Gagal menghapus produk');
    }
  };

  return (
    <section className="min-w-0 space-y-5">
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
        onDelete={deleteProduct}
      />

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
