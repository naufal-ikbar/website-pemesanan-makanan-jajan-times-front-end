import ScrollReveal from './ScrollReveal.jsx';
import { Clock3 } from 'lucide-react';

function FeatureSection() {
  return (
    <section className="border-y border-[#f1e5d4] bg-white/65">
      <div className="mx-auto grid max-w-7xl grid-cols-2 gap-6 px-5 py-6 sm:grid-cols-4 sm:px-8 lg:px-12 text-center">
        {[
          ['Dibuat fresh', 'Setiap hari'],
          ['Banyak pilihan', 'Manis & gurih'],
          ['Harga bersahabat', 'Mulai dari 3K'],
          ['100% halal & alami', 'Bahan bermutu tanpa pengawet'],
        ].map(([title, subtitle]) => (
          <ScrollReveal
            key={title}
            className="text-center sm:text-left"
            animation="animate-fade-in-up animate-duration-800 animate-ease-out animate-delay-100"
          >
            <p className="font-extrabold text-[#542d1d]">{title}</p>
            <p className="mt-1 text-sm text-[#92745e]">{subtitle}</p>
          </ScrollReveal>
        ))}
        <ScrollReveal
          className="col-span-2 rounded-2xl border border-[#f1e5d4] bg-[#fffaf2] p-4 text-center shadow-sm sm:col-span-2 lg:col-span-full"
          animation="animate-fade-in-up animate-duration-800 animate-ease-out animate-delay-200"
        >
          <div className="flex items-center justify-center gap-2 text-[#9b6b32]">
            <Clock3 aria-hidden="true" size={16} />
            <p className="text-sm font-bold">Kedai Buka</p>
          </div>
          <p className="mt-1 text-lg font-black text-[#542d1d]">13.00 - 19.00</p>
        </ScrollReveal>
      </div>
    </section>
  );
}

export default FeatureSection;
