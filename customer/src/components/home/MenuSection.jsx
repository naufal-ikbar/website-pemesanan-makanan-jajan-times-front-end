import favorites from '../../utils/favorites.js';
import { Badge } from 'flowbite-react';
import { FaArrowRight } from 'react-icons/fa';
import ScrollReveal from './ScrollReveal.jsx';

function MenuSection() {
  return (
    <section
      id="menu"
      className="mx-auto max-w-7xl scroll-mt-24 px-5 py-16 sm:px-8 sm:py-24 lg:px-12"
    >
      <ScrollReveal
        className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between"
        animation="animate-fade-in-up animate-duration-900 animate-ease-out"
      >
        <div>
          <Badge color="failure" className="mb-3 inline-flex rounded-full px-3 py-1">
            Favorit Jajan Times
          </Badge>
          <h2 className="text-3xl font-black tracking-tight sm:text-4xl">Lagi pengen yang mana?</h2>
          <p className="mt-3 max-w-xl text-[#806756]">
            Ada camilan manis dan gurih yang siap bikin waktu santaimu makin seru.
          </p>
        </div>
        <a
          href="https://wa.me/6289667723845"
          target="_blank"
          rel="noreferrer"
          className="shrink-0 inline-flex items-center gap-2 font-bold text-[#b32624] hover:text-[#85201c]"
        >
          Lihat lebih banyak <FaArrowRight />
        </a>
      </ScrollReveal>

      <ScrollReveal
        className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4"
        animation="animate-fade-in-up animate-duration-1000 animate-ease-out animate-delay-150"
      >
        {favorites.map((item) => (
          <article
            key={item.name}
            className="group rounded-3xl border border-[#f0e2d0] bg-white p-5 shadow-sm transition duration-200 hover:-translate-y-1 hover:shadow-xl hover:shadow-[#6b341d]/10"
          >
            <div className={`grid aspect-[1.35] place-items-center rounded-2xl ${item.tone}`}>
              <span
                aria-hidden="true"
                className="text-7xl transition-transform duration-200 group-hover:scale-110"
              >
                {item.emoji}
              </span>
            </div>
            <div className="mt-5 flex items-start justify-between gap-3">
              <div>
                <h3 className="text-lg font-extrabold">{item.name}</h3>
                <p className="mt-1 text-sm leading-6 text-[#806756]">{item.detail}</p>
              </div>
              <span aria-hidden="true" className="text-xl text-[#b32624]">
                ♥︎
              </span>
            </div>
            <p className="mt-4 font-extrabold text-[#b32624]">{item.price}</p>
          </article>
        ))}
      </ScrollReveal>
    </section>
  );
}

export default MenuSection;
