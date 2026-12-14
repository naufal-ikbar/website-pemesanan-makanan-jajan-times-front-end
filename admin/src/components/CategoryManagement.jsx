import { useCallback, useEffect, useState } from 'react';
import { requestProducts } from '../services/productApi';

const EMPTY_CATEGORY = { name: '', description: '' };

export default function CategoryManagement({ onAuthExpired }) {
  const [categories, setCategories] = useState([]);
  const [form, setForm] = useState(EMPTY_CATEGORY);
  const [editingCategory, setEditingCategory] = useState(null);
  const [pendingDelete, setPendingDelete] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [successMessage, setSuccessMessage] = useState('');

  const loadCategories = useCallback(async () => {
    setIsLoading(true);
    setErrorMessage('');
    try {
      const data = await requestProducts('/categories', {}, onAuthExpired);
      setCategories(data.categories);
    } catch (error) {
      setErrorMessage(error.message || 'Gagal memuat kategori');
    } finally {
      setIsLoading(false);
    }
  }, [onAuthExpired]);

  useEffect(() => {
    let isCurrent = true;
    requestProducts('/categories', {}, onAuthExpired)
      .then((data) => {
        if (isCurrent) setCategories(data.categories);
      })
      .catch((error) => {
        if (isCurrent) setErrorMessage(error.message || 'Gagal memuat kategori');
      })
      .finally(() => {
        if (isCurrent) setIsLoading(false);
      });

    return () => {
      isCurrent = false;
    };
  }, [onAuthExpired]);

  const resetForm = () => {
    setForm(EMPTY_CATEGORY);
    setEditingCategory(null);
  };

  const submitCategory = async (event) => {
    event.preventDefault();
    setIsSaving(true);
    setErrorMessage('');
    setSuccessMessage('');
    try {
      const isEditing = Boolean(editingCategory);
      const path = isEditing ? `/categories/${editingCategory.id}` : '/categories';
      const data = await requestProducts(path, {
        method: isEditing ? 'PUT' : 'POST',
        body: JSON.stringify(form),
      }, onAuthExpired);
      setCategories((current) => (
        isEditing
          ? current.map((category) => (category.id === data.category.id ? data.category : category))
          : [...current, data.category].sort((a, b) => a.name.localeCompare(b.name, 'id'))
      ));
      setSuccessMessage(isEditing ? 'Kategori berhasil diperbarui.' : 'Kategori berhasil ditambahkan.');
      resetForm();
    } catch (error) {
      setErrorMessage(error.message || 'Gagal menyimpan kategori');
    } finally {
      setIsSaving(false);
    }
  };

  const deleteCategory = async () => {
    if (!pendingDelete) return;
    setErrorMessage('');
    setSuccessMessage('');
    try {
      await requestProducts(`/categories/${pendingDelete.id}`, { method: 'DELETE' }, onAuthExpired);
      setCategories((current) => current.filter((category) => category.id !== pendingDelete.id));
      setSuccessMessage('Kategori berhasil dihapus.');
      setPendingDelete(null);
    } catch (error) {
      setErrorMessage(error.message || 'Gagal menghapus kategori');
      setPendingDelete(null);
    }
  };

  return (
    <section className="space-y-5">
      <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm sm:p-6">
        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
          <div>
            <h2 className="text-lg font-black text-gray-900">
              {editingCategory ? 'Ubah Kategori' : 'Tambah Kategori'}
            </h2>
            <p className="mt-1 text-sm text-gray-500">Kelompokkan produk agar menu lebih mudah dikelola.</p>
          </div>
          <button
            type="button"
            onClick={loadCategories}
            disabled={isLoading}
            className="rounded-xl border border-gray-300 px-4 py-2 text-sm font-bold text-gray-700 hover:bg-gray-50 disabled:opacity-50"
          >
            Muat ulang
          </button>
        </div>
        <form onSubmit={submitCategory} className="mt-5 grid gap-4 md:grid-cols-2">
          <label className="space-y-1.5 text-sm font-semibold text-gray-700">
            Nama kategori <span className="text-red-600">*</span>
            <input
              value={form.name}
              onChange={(event) => setForm((current) => ({ ...current, name: event.target.value }))}
              maxLength={100}
              required
              className="w-full rounded-xl border border-gray-300 px-3 py-2.5 font-normal outline-none focus:border-[#9B1B1E] focus:ring-2 focus:ring-red-100"
            />
          </label>
          <label className="space-y-1.5 text-sm font-semibold text-gray-700">
            Deskripsi
            <input
              value={form.description}
              onChange={(event) => setForm((current) => ({ ...current, description: event.target.value }))}
              className="w-full rounded-xl border border-gray-300 px-3 py-2.5 font-normal outline-none focus:border-[#9B1B1E] focus:ring-2 focus:ring-red-100"
            />
          </label>
          <div className="flex gap-2 md:col-span-2 md:justify-end">
            {editingCategory && (
              <button
                type="button"
                onClick={resetForm}
                className="rounded-xl border border-gray-300 px-4 py-2.5 text-sm font-bold text-gray-700 hover:bg-gray-50"
              >
                Batal
              </button>
            )}
            <button
              type="submit"
              disabled={isSaving}
              className="rounded-xl bg-[#9B1B1E] px-4 py-2.5 text-sm font-bold text-white hover:bg-[#7f1518] disabled:opacity-60"
            >
              {isSaving ? 'Menyimpan...' : editingCategory ? 'Simpan Perubahan' : 'Tambah Kategori'}
            </button>
          </div>
        </form>
      </div>

      {successMessage && (
        <div role="status" aria-live="polite" className="rounded-xl border border-green-200 bg-green-50 px-4 py-3 text-sm font-semibold text-green-800">
          {successMessage}
        </div>
      )}
      {errorMessage && (
        <div role="alert" className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800">
          {errorMessage}
        </div>
      )}

      <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm">
        {isLoading ? (
          <p className="p-10 text-center text-sm font-medium text-gray-500">Memuat kategori...</p>
        ) : categories.length === 0 ? (
          <p className="p-10 text-center text-sm font-medium text-gray-500">Belum ada kategori.</p>
        ) : (
          <div className="divide-y divide-gray-100">
            {categories.map((category) => (
              <div key={category.id} className="flex flex-col justify-between gap-3 p-4 sm:flex-row sm:items-center sm:px-5">
                <div className="min-w-0">
                  <h3 className="font-bold text-gray-900">{category.name}</h3>
                  <p className="mt-1 whitespace-pre-wrap break-words text-sm text-gray-500">
                    {category.description || 'Tanpa deskripsi'}
                  </p>
                </div>
                <div className="flex shrink-0 gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      setEditingCategory(category);
                      setForm({ name: category.name, description: category.description || '' });
                    }}
                    className="rounded-lg border border-gray-200 px-3 py-1.5 text-xs font-bold text-gray-700 hover:border-[#9B1B1E] hover:text-[#9B1B1E]"
                  >
                    Ubah
                  </button>
                  <button
                    type="button"
                    onClick={() => setPendingDelete(category)}
                    className="rounded-lg border border-red-100 px-3 py-1.5 text-xs font-bold text-red-700 hover:bg-red-50"
                  >
                    Hapus
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {pendingDelete && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-gray-950/55 p-4 backdrop-blur-sm">
          <section
            role="dialog"
            aria-modal="true"
            aria-labelledby="delete-category-title"
            className="w-full max-w-md rounded-3xl bg-white p-6 text-center shadow-2xl sm:p-8"
          >
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-red-50 text-2xl text-red-600" aria-hidden="true">
              !
            </div>
            <h2 id="delete-category-title" className="mt-4 text-xl font-black text-gray-900">Hapus kategori?</h2>
            <p className="mt-2 text-sm leading-6 text-gray-600">
              Kategori <span className="font-bold text-gray-900">“{pendingDelete.name}”</span> tidak bisa dihapus jika masih digunakan produk.
            </p>
            <div className="mt-6 flex flex-col-reverse justify-center gap-3 sm:flex-row">
              <button
                type="button"
                onClick={() => setPendingDelete(null)}
                className="rounded-xl border border-gray-300 px-5 py-2.5 text-sm font-bold text-gray-700 hover:bg-gray-50"
              >
                Batal
              </button>
              <button
                type="button"
                onClick={deleteCategory}
                className="rounded-xl bg-red-600 px-5 py-2.5 text-sm font-bold text-white hover:bg-red-700"
              >
                Ya, hapus kategori
              </button>
            </div>
          </section>
        </div>
      )}
    </section>
  );
}
