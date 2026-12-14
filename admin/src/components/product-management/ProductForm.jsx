import { useState } from 'react';

const MAX_IMAGE_SIZE_BYTES = 2 * 1024 * 1024;

const EMPTY_FORM = {
  category_id: '',
  name: '',
  description: '',
  price: '',
  image: '',
  production_type: 'ready',
  is_customizable: false,
  is_available: true,
};

function formatPrice(value) {
  const [whole = '', fraction] = String(value ?? '').replace(/[^\d,]/g, '').split(',');
  const normalizedWhole = whole.replace(/^0+(?=\d)/, '').slice(0, 10);
  const formattedWhole = normalizedWhole
    ? Number(normalizedWhole).toLocaleString('id-ID')
    : '';

  return fraction === undefined
    ? formattedWhole
    : `${formattedWhole}${formattedWhole ? ',' : '0,'}${fraction.slice(0, 2)}`;
}

function parsePrice(value) {
  return Number(value.replace(/\./g, '').replace(',', '.'));
}

export default function ProductForm({ product, categories, onClose, onSave, isSaving }) {
  const [form, setForm] = useState(() => (
    product
      ? {
          category_id: String(product.category_id),
          name: product.name,
          description: product.description || '',
          price: formatPrice(
            new Intl.NumberFormat('id-ID', { maximumFractionDigits: 2 }).format(Number(product.price)),
          ),
          image: product.image || '',
          production_type: product.production_type,
          is_customizable: product.is_customizable,
          is_available: product.is_available,
        }
      : { ...EMPTY_FORM }
  ));
  const [imageError, setImageError] = useState('');

  const updateField = (event) => {
    const { name, value, type, checked } = event.target;
    setForm((current) => ({
      ...current,
      [name]: type === 'checkbox'
        ? checked
        : name === 'price'
          ? formatPrice(value)
          : value,
    }));
  };

  const handleImageChange = (event) => {
    const file = event.target.files?.[0];
    setImageError('');
    if (!file) return;

    if (!['image/jpeg', 'image/png', 'image/webp'].includes(file.type)) {
      setImageError('Pilih gambar dengan format JPG, PNG, atau WebP.');
      event.target.value = '';
      return;
    }

    if (file.size > MAX_IMAGE_SIZE_BYTES) {
      setImageError('Ukuran gambar maksimal 2 MB.');
      event.target.value = '';
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result !== 'string') {
        setImageError('Gambar gagal dibaca. Silakan coba file lain.');
        return;
      }
      setForm((current) => ({ ...current, image: reader.result }));
    };
    reader.onerror = () => setImageError('Gambar gagal dibaca. Silakan coba file lain.');
    reader.readAsDataURL(file);
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    onSave({
      ...form,
      category_id: Number(form.category_id),
      price: parsePrice(form.price),
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/50 p-3 sm:p-6">
      <section
        role="dialog"
        aria-modal="true"
        aria-labelledby="product-form-title"
        className="my-auto max-h-[95vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-white shadow-2xl"
      >
        <div className="flex items-start justify-between border-b border-gray-100 px-5 py-4 sm:px-6">
          <div>
            <h2 id="product-form-title" className="text-lg font-black text-gray-900">
              {product ? 'Ubah Produk' : 'Tambah Produk'}
            </h2>
            <p className="mt-1 text-sm text-gray-500">Lengkapi informasi sesuai data produk.</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg px-2 py-1 text-xl leading-none text-gray-400 hover:bg-gray-100 hover:text-gray-700"
            aria-label="Tutup formulir"
          >
            &times;
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 p-5 sm:p-6">
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="space-y-1.5 text-sm font-semibold text-gray-700">
              Nama produk <span className="text-red-600">*</span>
              <input
                name="name"
                value={form.name}
                onChange={updateField}
                maxLength={150}
                required
                className="w-full rounded-xl border border-gray-300 px-3 py-2.5 font-normal outline-none focus:border-[#9B1B1E] focus:ring-2 focus:ring-red-100"
              />
            </label>
            <label className="space-y-1.5 text-sm font-semibold text-gray-700">
              Kategori <span className="text-red-600">*</span>
              <select
                name="category_id"
                value={form.category_id}
                onChange={updateField}
                required
                className="w-full rounded-xl border border-gray-300 bg-white px-3 py-2.5 font-normal outline-none focus:border-[#9B1B1E] focus:ring-2 focus:ring-red-100"
              >
                <option value="" disabled>Pilih kategori</option>
                {categories.map((category) => (
                  <option key={category.id} value={category.id}>{category.name}</option>
                ))}
              </select>
            </label>
            <label className="space-y-1.5 text-sm font-semibold text-gray-700">
              Harga (Rp) <span className="text-red-600">*</span>
              <input
                name="price"
                type="text"
                value={form.price}
                onChange={updateField}
                inputMode="decimal"
                placeholder="Contoh: 15.000"
                aria-describedby="product-price-hint"
                required
                className="w-full rounded-xl border border-gray-300 px-3 py-2.5 font-normal outline-none focus:border-[#9B1B1E] focus:ring-2 focus:ring-red-100"
              />
            </label>
            <label className="space-y-1.5 text-sm font-semibold text-gray-700">
              Tipe produksi <span className="text-red-600">*</span>
              <select
                name="production_type"
                value={form.production_type}
                onChange={updateField}
                className="w-full rounded-xl border border-gray-300 bg-white px-3 py-2.5 font-normal outline-none focus:border-[#9B1B1E] focus:ring-2 focus:ring-red-100"
              >
                <option value="ready">Ready Stock</option>
                <option value="by_order">By order</option>
              </select>
            </label>
          </div>

          <label className="block space-y-1.5 text-sm font-semibold text-gray-700">
            Deskripsi
            <textarea
              name="description"
              value={form.description}
              onChange={updateField}
              rows="3"
              className="w-full resize-y rounded-xl border border-gray-300 px-3 py-2.5 font-normal outline-none focus:border-[#9B1B1E] focus:ring-2 focus:ring-red-100"
            />
          </label>

          <div className="space-y-2 text-sm font-semibold text-gray-700">
            <label htmlFor="product-image" className="block">Gambar produk</label>
            <input
              id="product-image"
              name="imageFile"
              type="file"
              accept="image/jpeg,image/png,image/webp"
              onChange={handleImageChange}
              className="block w-full rounded-xl border border-gray-300 px-3 py-2.5 font-normal file:mr-3 file:rounded-lg file:border-0 file:bg-red-50 file:px-3 file:py-1.5 file:font-semibold file:text-[#9B1B1E]"
            />
            <p className="text-xs font-normal text-gray-500">Format JPG, PNG, atau WebP. Maksimal 2 MB.</p>
            {imageError && <p role="alert" className="text-xs font-medium text-red-700">{imageError}</p>}
            {form.image && (
              <div className="flex items-center gap-3">
                <img
                  src={form.image}
                  alt="Pratinjau gambar produk"
                  className="h-auto w-16 rounded-lg border border-gray-200 object-cover"
                />
                <button
                  type="button"
                  onClick={() => setForm((current) => ({ ...current, image: '' }))}
                  className="rounded-lg border border-gray-300 px-3 py-1.5 text-xs font-bold text-gray-700 hover:bg-gray-50"
                >
                  Hapus gambar
                </button>
              </div>
            )}
          </div>

          <div className="flex flex-col gap-3 sm:flex-row">
            <label className="flex items-center gap-2 text-sm font-medium text-gray-700">
              <input
                name="is_customizable"
                type="checkbox"
                checked={form.is_customizable}
                onChange={updateField}
                className="h-4 w-4 accent-[#9B1B1E]"
              />
              Produk dapat dikustomisasi
            </label>
            <label className="flex items-center gap-2 text-sm font-medium text-gray-700 sm:ml-4">
              <input
                name="is_available"
                type="checkbox"
                checked={form.is_available}
                onChange={updateField}
                className="h-4 w-4 accent-[#9B1B1E]"
              />
              Produk tersedia
            </label>
          </div>

          <div className="flex justify-end gap-2 border-t border-gray-100 pt-4">
            <button
              type="button"
              onClick={onClose}
              disabled={isSaving}
              className="rounded-xl border border-gray-300 px-4 py-2.5 text-sm font-bold text-gray-700 hover:bg-gray-50 disabled:opacity-50"
            >
              Batal
            </button>
            <button
              type="submit"
              disabled={isSaving || categories.length === 0}
              className="rounded-xl bg-[#9B1B1E] px-4 py-2.5 text-sm font-bold text-white hover:bg-[#7f1518] disabled:cursor-not-allowed disabled:opacity-60"
            >
              {isSaving ? 'Menyimpan...' : 'Simpan Produk'}
            </button>
          </div>
        </form>
      </section>
    </div>
  );
}
