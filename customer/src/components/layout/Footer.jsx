import { BsArrowUpRight, BsChatQuoteFill, BsInstagram, BsWhatsapp } from 'react-icons/bs';
import { FaLocationDot } from 'react-icons/fa6';
import { FaClock } from 'react-icons/fa';
import { BiSolidFoodMenu } from 'react-icons/bi';
import logo from '../../assets/logo_jajan_times.webp';
import { AiFillHome } from 'react-icons/ai';
import ScrollReveal from '../home/ScrollReveal.jsx';
import { Link } from 'react-router-dom';
const currentYear = new Date().getFullYear();

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-[#542d1d] text-[#fffaf2]">
      <div
        className="pointer-events-none absolute -right-24 -top-32 h-80 w-80 rounded-full bg-[#b32624]/25 blur-3xl"
        aria-hidden="true"
      />
      <div className="relative mx-auto max-w-7xl px-5 pb-6 pt-12 sm:px-8 sm:pt-16 lg:px-12">
        <ScrollReveal
          className="mb-12 flex flex-col justify-between gap-6 rounded-[1.75rem] border border-white/10 bg-white/[0.06] p-6 sm:flex-row sm:items-center sm:p-8"
          animation="animate-fade-in-up animate-duration-1000 animate-ease-out"
        >
          <div>
            <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#f6c94e]">
              Ada camilan buat harimu
            </p>
            <h2 className="mt-2 text-2xl font-black tracking-tight sm:text-3xl">
              Yuk, pilih jajan favoritmu!
            </h2>
            <p className="mt-2 text-sm leading-6 text-[#ead7c1]">
              Dibuat fresh, disajikan dengan hati.
            </p>
          </div>
          <Link
            to="/menu"
            className="inline-flex w-fit shrink-0 items-center gap-2 rounded-full bg-[#f6c94e] px-5 py-3 text-sm font-extrabold text-[#542d1d] transition duration-200 hover:-translate-y-0.5 hover:bg-[#ffda73] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#542d1d]"
          >
            Lihat menu <BsArrowUpRight aria-hidden="true" />
          </Link>
        </ScrollReveal>

        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1fr] lg:gap-8">
          <ScrollReveal
            animation="animate-fade-in-up animate-duration-800 animate-ease-out"
          >
            <Link
              to="/"
              className="inline-flex items-center gap-3 rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f6c94e]"
              aria-label="Jajan Times, kembali ke beranda"
            >
              <img
                src={logo}
                alt="logo Jajan Times"
                loading="lazy"
                className="h-auto w-12 rounded-full border-2 border-[#f0bd3d] object-contain"
              />
              <span className="text-xl font-black tracking-tight">Jajan Times</span>
            </Link>
            <p className="mt-4 max-w-xs text-sm leading-6 text-[#ead7c1]">
              Teman terbaik di setiap gigitan. Temukan camilan favoritmu dan bikin harimu lebih
              menyenangkan.
            </p>
          </ScrollReveal>

          <ScrollReveal
            animation="animate-fade-in-up animate-duration-800 animate-ease-out animate-delay-100"
          >
            <h3 className="text-sm font-extrabold uppercase tracking-[0.14em] text-[#f6c94e]">
              Jelajahi
            </h3>
            <div className="mt-4 flex flex-col gap-3">
              <Link
                to="/"
                className="inline-flex w-fit items-center gap-2 text-sm text-[#ead7c1] transition-colors hover:text-[#f6c94e] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f6c94e] focus-visible:ring-offset-2 focus-visible:ring-offset-[#542d1d]"
              >
                <AiFillHome aria-hidden="true" className="text-base" />
                Beranda
              </Link>
              <Link
                to="#menu"
                className="inline-flex w-fit items-center gap-2 text-sm text-[#ead7c1] transition-colors hover:text-[#f6c94e] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f6c94e] focus-visible:ring-offset-2 focus-visible:ring-offset-[#542d1d]"
              >
                <BiSolidFoodMenu aria-hidden="true" className="text-base" />
                Menu camilan
              </Link>
              <Link
                to="/testimoni"
                target="_blank"
                rel="noreferrer"
                className="inline-flex w-fit items-center gap-2 text-sm text-[#ead7c1] transition-colors hover:text-[#f6c94e] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f6c94e] focus-visible:ring-offset-2 focus-visible:ring-offset-[#542d1d]"
              >
                <BsChatQuoteFill aria-hidden="true" className="text-base" />
                Testimoni
              </Link>
            </div>
          </ScrollReveal>

          <ScrollReveal
            className="lg:-translate-x-4"
            animation="animate-fade-in-up animate-duration-800 animate-ease-out animate-delay-200"
          >
            <h3 className="text-sm font-extrabold uppercase tracking-[0.14em] text-[#f6c94e]">
              Lokasi &amp; Jam Buka
            </h3>
            <div className="mt-4 flex flex-col gap-3">
              <a
                href="/"
                className="inline-flex w-fit items-center gap-2 text-sm text-[#ead7c1] transition-colors hover:text-[#f6c94e] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f6c94e] focus-visible:ring-offset-2 focus-visible:ring-offset-[#542d1d]"
              >
                <FaLocationDot aria-hidden="true" className="text-base" />
                Komp. Tirta Regency Blok D no 2, Bandung
              </a>
              <a
                href="#menu"
                className="inline-flex w-fit items-center gap-2 text-sm text-[#ead7c1] transition-colors hover:text-[#f6c94e] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f6c94e] focus-visible:ring-offset-2 focus-visible:ring-offset-[#542d1d]"
              >
                <FaClock aria-hidden="true" className="text-base" />
                Kedai buka setiap hari pukul 13.00 - 19.00 WIB
              </a>
            </div>
          </ScrollReveal>

          <ScrollReveal
            animation="animate-fade-in-up animate-duration-800 animate-ease-out animate-delay-300"
          >
            <h3 className="text-sm font-extrabold uppercase tracking-[0.14em] text-[#f6c94e]">
              Pesan &amp; tanya
            </h3>
            <p className="mt-4 max-w-xs text-sm leading-6 text-[#ead7c1]">
              Ada pertanyaan atau mau pesan? Kami siap membantu.
            </p>
            <a
              href="https://wa.me/6289667723845"
              target="_blank"
              rel="noreferrer"
              className="mt-3 inline-flex items-center gap-2 text-sm font-bold text-white transition-colors hover:text-[#f6c94e] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f6c94e] !text-[#25d366]"
            >
              <BsWhatsapp aria-hidden="true" className="text-[#25d366] text-lg" />
              Hubungi via WhatsApp
              <BsArrowUpRight aria-hidden="true" className="text-base" />
            </a>
          </ScrollReveal>

          <ScrollReveal
            animation="animate-fade-in-up animate-duration-800 animate-ease-out animate-delay-400"
          >
            <h3 className="text-sm font-extrabold uppercase tracking-[0.14em] text-[#f6c94e]">
              Ikuti kami
            </h3>
            <p className="mt-4 text-sm leading-6 text-[#ead7c1]">
              Intip camilan dan cerita terbaru Jajan Times.
            </p>
            <a
              href="https://www.instagram.com/jajantimes"
              target="_blank"
              rel="noreferrer"
              aria-label="Ikuti Jajan Times di Instagram"
              className="mt-4 inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/20 text-lg text-white transition duration-200 hover:border-[#f6c94e] hover:bg-[#f6c94e] hover:text-[#542d1d] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f6c94e]"
            >
              <BsInstagram aria-hidden="true" />
            </a>
          </ScrollReveal>
        </div>

        <ScrollReveal
          className="mt-10 border-t border-white/15 pt-5 text-center text-xs text-[#d9c2aa] sm:flex sm:items-center sm:justify-between sm:text-left"
          animation="animate-fade-in-up animate-duration-800 animate-ease-out"
        >
          <p>© {currentYear} Jajan Times. Dibuat dengan sepenuh hati.</p>
          <p className="mt-2 sm:mt-0">Camilan enak, suasana makin asik ✦</p>
        </ScrollReveal>
      </div>
    </footer>
  );
}

export default Footer;
