import { useState } from 'react';
import { MessageCircleHeart, Sparkles, Star } from 'lucide-react';
import Footer from '../components/layout/Footer.jsx';
import TestimonialCard from '../components/testimoni/TestimonialCard.jsx';
import TestimonialForm from '../components/testimoni/TestimonialForm.jsx';
import initialTestimonials from '../data/testimonials.js';

export default function TestimoniPages() {
  const [testimonials, setTestimonials] = useState(initialTestimonials);
  const [notice, setNotice] = useState('');
  const averageRating = (
    testimonials.reduce((total, testimonial) => total + testimonial.rating, 0) /
    testimonials.length
  ).toFixed(1);

  const addTestimonial = (testimonial) => {
    setTestimonials((current) => [
      { ...testimonial, id: `${Date.now()}-${current.length}` },
      ...current,
    ]);
    setNotice('Makasih sudah berbagi cerita! Ulasanmu berhasil ditambahkan.');
  };

  return (
    <div className="min-h-screen overflow-hidden bg-[#fffaf2] text-[#3d2116]">
      <section className="relative isolate">
        <div className="absolute -left-24 top-8 -z-10 h-72 w-72 rounded-full bg-[#f7d88e]/35 blur-3xl" />
        <div className="absolute -right-20 bottom-0 -z-10 h-80 w-80 rounded-full bg-[#f2b7a0]/30 blur-3xl" />

        <div className="mx-auto max-w-7xl px-5 pb-10 pt-12 sm:px-8 sm:pb-14 sm:pt-16 lg:px-12">
          <div className="mx-auto max-w-3xl text-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#f0dfc7] bg-white/80 px-4 py-2 text-sm font-bold text-[#9b6b32] shadow-sm">
              <Sparkles aria-hidden="true" className="h-4 w-4" />
              Cerita kecil, bikin ngiler
            </span>
            <h1 className="mt-5 text-4xl font-black tracking-tight sm:text-5xl">
              Kata mereka tentang <span className="text-[#b32624]">Jajan Times</span>
            </h1>
            <p className="mx-auto mt-4 max-w-2xl text-base leading-7 text-[#806756] sm:text-lg">
              Dari gigitan pertama sampai camilan terakhir, pengalaman jajanmu selalu punya
              cerita. Intip keseruan mereka, lalu ceritakan punyamu!
            </p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 pb-16 sm:px-8 sm:pb-24 lg:px-12">
        <div className="mb-8 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 rounded-3xl border border-[#ead9c5] bg-white/80 px-5 py-4 text-sm text-[#806756] shadow-sm sm:justify-start sm:px-7">
          <div className="inline-flex items-center gap-2">
            <MessageCircleHeart aria-hidden="true" className="h-5 w-5 text-[#b32624]" />
            <strong className="text-[#542d1d]">{testimonials.length}</strong> cerita dari pelanggan
          </div>
          <div className="inline-flex items-center gap-2">
            <Star aria-hidden="true" className="h-5 w-5 fill-[#e2a72e] text-[#e2a72e]" />
            <strong className="text-[#542d1d]">{averageRating}</strong> rata-rata rating
          </div>
        </div>

        <div className="grid items-start gap-8 lg:grid-cols-[1.4fr_0.9fr]">
          <div>
            <div className="mb-5 flex items-end justify-between gap-4 border-b border-[#ead9c5] pb-4">
              <div>
                <p className="text-sm font-bold uppercase tracking-[0.16em] text-[#9b6b32]">
                  Dari hati ke hati
                </p>
                <h2 className="mt-1 text-2xl font-black text-[#542d1d]">Ulasan pelanggan</h2>
              </div>
              <span className="text-sm font-semibold text-[#92745e]">
                {testimonials.length} ulasan
              </span>
            </div>

            {notice && (
              <p
                className="mb-5 rounded-2xl border border-[#b8d7aa] bg-[#f1f8ed] px-4 py-3 text-sm font-semibold text-[#426436]"
                role="status"
              >
                {notice}
              </p>
            )}

            <div className="grid gap-4 sm:grid-cols-2">
              {testimonials.map((testimonial) => (
                <TestimonialCard key={testimonial.id} testimonial={testimonial} />
              ))}
            </div>
          </div>

          <TestimonialForm onSubmit={addTestimonial} />
        </div>
      </section>

      <Footer />
    </div>
  );
}