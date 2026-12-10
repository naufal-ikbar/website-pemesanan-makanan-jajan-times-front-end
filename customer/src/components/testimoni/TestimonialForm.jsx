import { useState } from 'react';
import { Send, Star } from 'lucide-react';

const initialForm = { name: '', review: '', rating: 0 };

export default function TestimonialForm({ onSubmit }) {
  const [form, setForm] = useState(initialForm);
  const [error, setError] = useState('');

  const handleSubmit = (event) => {
    event.preventDefault();

    if (form.rating === 0) {
      setError('Pilih dulu rating bintangmu, ya.');
      return;
    }

    onSubmit({
      name: form.name.trim(),
      review: form.review.trim(),
      rating: form.rating,
    });
    setForm(initialForm);
    setError('');
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-3xl border border-[#ead9c5] bg-white p-6 shadow-lg shadow-[#542d1d]/5 sm:p-8"
    >
      <div className="mb-6">
        <p className="text-sm font-bold uppercase tracking-[0.16em] text-[#9b6b32]">
          Cerita dari kamu
        </p>
        <h2 className="mt-2 text-2xl font-black text-[#542d1d]">Bagikan pengalamanmu</h2>
        <p className="mt-2 text-sm leading-6 text-[#806756]">
          Satu cerita kecil darimu bisa jadi rekomendasi besar buat teman-teman yang lagi cari
          camilan.
        </p>
      </div>

      <div className="space-y-5">
        <div>
          <label htmlFor="testimonial-name" className="mb-2 block text-sm font-bold text-[#542d1d]">
            Nama kamu
          </label>
          <input
            id="testimonial-name"
            name="name"
            type="text"
            autoComplete="name"
            maxLength={50}
            required
            value={form.name}
            onChange={(event) => setForm({ ...form, name: event.target.value })}
            placeholder="Contoh: Rani"
            className="w-full rounded-2xl border border-[#ead9c5] bg-[#fffaf2] px-4 py-3 text-sm text-[#3d2116] placeholder:text-[#b6a394] focus:border-[#b32624] focus:outline-none focus:ring-2 focus:ring-[#b32624]/15"
          />
        </div>

        <fieldset>
          <legend className="mb-2 block text-sm font-bold text-[#542d1d]">
            Seberapa suka kamu?
          </legend>
          <div className="flex items-center gap-1" role="group" aria-label="Pilih rating bintang">
            {Array.from({ length: 5 }, (_, index) => {
              const rating = index + 1;
              return (
                <button
                  key={rating}
                  type="button"
                  aria-label={`${rating} bintang`}
                  aria-pressed={form.rating === rating}
                  onClick={() => {
                    setForm({ ...form, rating });
                    setError('');
                  }}
                  className="rounded-lg p-1 text-[#e2a72e] transition hover:scale-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#d9a62e]"
                >
                  <Star
                    aria-hidden="true"
                    className={`h-7 w-7 ${rating <= form.rating ? 'fill-current' : ''}`}
                  />
                </button>
              );
            })}
            <span className="ml-2 text-sm text-[#92745e]">
              {form.rating ? `${form.rating} dari 5` : 'Pilih bintang'}
            </span>
          </div>
          {error && (
            <p className="mt-2 text-sm font-medium text-[#b32624]" role="alert">
              {error}
            </p>
          )}
        </fieldset>

        <div>
          <label htmlFor="testimonial-review" className="mb-2 block text-sm font-bold text-[#542d1d]">
            Ceritakan pengalamanmu
          </label>
          <textarea
            id="testimonial-review"
            name="review"
            rows={5}
            minLength={8}
            maxLength={400}
            required
            value={form.review}
            onChange={(event) => setForm({ ...form, review: event.target.value })}
            placeholder="Camilannya enak, porsinya pas, dan..."
            className="w-full resize-y rounded-2xl border border-[#ead9c5] bg-[#fffaf2] px-4 py-3 text-sm leading-6 text-[#3d2116] placeholder:text-[#b6a394] focus:border-[#b32624] focus:outline-none focus:ring-2 focus:ring-[#b32624]/15"
          />
          <p className="mt-1 text-right text-xs text-[#92745e]">{form.review.length}/400</p>
        </div>

        <button
          type="submit"
          className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#b32624] px-6 py-3.5 font-bold text-white shadow-md shadow-[#7b211d]/20 transition hover:-translate-y-0.5 hover:bg-[#8f211f] hover:shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#d9a62e] focus-visible:ring-offset-2"
        >
          Kirim ulasan
          <Send aria-hidden="true" className="h-4 w-4" />
        </button>
      </div>
    </form>
  );
}
