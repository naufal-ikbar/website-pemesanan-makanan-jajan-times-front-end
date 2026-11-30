import { Badge, Button } from 'flowbite-react';
import browniesMenu from '../assets/brownies-menu.jpg';
import kitchenMenu from '../assets/kitchen-menu.jpg';
import welcomeCustomer from '../assets/welcome-customer.webp';
import { FaArrowRight } from "react-icons/fa";
const favorites = [
  {
    name: 'Fudgy Brownies',
    detail: 'Lembut, rich, dan selalu bikin rindu',
    price: 'Mulai 3K',
    emoji: '🍫',
    tone: 'bg-[#f5e1c4]',
  },
  {
    name: 'Mie Mentai',
    detail: 'Creamy gurih dengan saus mentai',
    price: 'Mulai 11K',
    emoji: '🍜',
    tone: 'bg-[#ffe5cf]',
  },
  {
    name: 'Dimsum Keju',
    detail: 'Hangat, cheesy, cocok buat ngemil',
    price: 'Mulai 10K',
    emoji: '🥟',
    tone: 'bg-[#f7e8d2]',
  },
  {
    name: 'Chewy Dubai',
    detail: 'Camilan manis untuk mood yang manis',
    price: '17K',
    emoji: '🍪',
    tone: 'bg-[#f1dfca]',
  },
];

export default function HomePages() {
  return (
    <div className="overflow-hidden bg-[#fffaf2] text-[#3d2116]">
      <section className="relative isolate overflow-hidden px-5 pb-3 pt-7 sm:px-8 sm:pb-6 sm:pt-10 lg:px-12 lg:pt-14">
        <div className="pointer-events-none absolute -right-24 top-0 -z-10 h-72 w-72 rounded-full bg-[#f6c94e]/20 blur-3xl" />
        <div className="pointer-events-none absolute -left-28 bottom-0 -z-10 h-64 w-64 rounded-full bg-[#f2b7a0]/20 blur-3xl" />
        <div className="relative mx-auto grid max-w-7xl grid-cols-[1fr] items-center gap-2 sm:grid-cols-[1.2fr_0.8fr] sm:gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:gap-12">
          <div className="relative z-10 py-5 sm:py-8 lg:py-12 max-sm:flex max-sm:flex-col max-sm:items-center max-sm:text-center">
            <p className="mb-3 text-[11px] font-extrabold uppercase tracking-[0.18em] text-[#9b6b32] sm:mb-5 sm:text-xs">
              Manisnya hari dimulai di sini <span className="text-[#b32624]">✦</span>
            </p>
            <h1 className="max-w-2xl text-[1.65rem] font-black leading-[1.08] tracking-tight text-[#542d1d] sm:text-4xl lg:text-6xl">
              Selamat datang di
              <span className="mt-1 block text-[#b32624] sm:mt-2">Jajan Times!</span>
            </h1>
            <p className="mt-3 max-w-xl text-xs leading-5 text-[#765b4b] sm:mt-5 sm:text-base sm:leading-7 lg:text-lg">
              Temukan camilan favoritmu—dibuat fresh, disajikan dengan hati.
            </p>
            <a
              href="#menu"
              className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-[#b32624] px-3.5 py-2.5 text-xs font-bold text-white shadow-md shadow-[#7b211d]/20 transition duration-200 hover:-translate-y-0.5 hover:bg-[#8f211f] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f0bd3d] focus-visible:ring-offset-2 focus-visible:ring-offset-[#fffaf2] sm:mt-6 sm:gap-2 sm:px-5 sm:py-3 sm:text-sm"
            >
              Jelajahi menu <span aria-hidden="true">→</span>
            </a>
          </div>
          <div className="relative flex h-full min-h-44 items-end justify-center sm:min-h-64 lg:min-h-96">
            <div className="absolute bottom-3 right-1/2 h-3/4 w-4/5 translate-x-1/2 rounded-full bg-[#efc5a5]/35 blur-3xl" />
            <span
              className="absolute right-1 top-5 z-20 rotate-12 text-lg text-[#b32624] sm:right-8 sm:top-8 sm:text-3xl"
              aria-hidden="true"
            >
              ♡
            </span>
            <span
              className="absolute bottom-8 left-0 z-20 rotate-[-10deg] text-lg text-[#d99b18] sm:bottom-12 sm:left-8 sm:text-2xl"
              aria-hidden="true"
            >
              ✦
            </span>
            <img
              src={welcomeCustomer}
              alt="Pelanggan Jajan Times menikmati brownies"
              className="relative z-10 max-h-80 w-full object-contain object-bottom lg:max-h-[25rem]"
            />
          </div>
        </div>
      </section>

      <section className="relative isolate">
        <div className="absolute -left-24 top-12 -z-10 h-72 w-72 rounded-full bg-[#f7d88e]/35 blur-3xl" />
        <div className="absolute -right-20 bottom-0 -z-10 h-80 w-80 rounded-full bg-[#f2b7a0]/30 blur-3xl" />
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 pb-16 pt-12 sm:px-8 sm:pb-24 sm:pt-20 lg:grid-cols-[1.05fr_0.95fr] lg:px-12">
          <div className="max-w-2xl">
            <Badge
              color="warning"
              className="mb-6 inline-flex rounded-full px-3 py-1 text-[#8a351f]"
            >
              Camilan rumahan, dibuat sepenuh hati
            </Badge>
            <h2 className="text-5xl font-black leading-[1.05] tracking-tight sm:text-6xl lg:text-7xl">
              Teman terbaik
              <span className="block text-[#b32624]">di setiap gigitan.</span>
            </h2>
            <p className="mt-6 max-w-xl text-lg leading-8 text-[#765b4b] sm:text-xl">
              Dari fudgy brownies sampai hot kitchen yang hangat, selalu ada jajan enak untuk
              menemani harimu.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button
                href="#menu"
                color="red"
                className="rounded-full !bg-[#b32624] px-5 py-1 text-base font-bold !text-white hover:!bg-[#921d1c]"
              >
                Lihat menu
                <span aria-hidden="true" className="ml-2">
                  ↗
                </span>
              </Button>
              <Button
                href="https://wa.me/6289667723845"
                target="_blank"
                rel="noreferrer"
                color="light"
                className="rounded-full border border-[#ead9c5] !bg-white/80 px-5 py-1 text-base font-bold !text-[#5b3928] hover:!bg-[#fff3df] hover:!border-[#b32624]"
              >
                Tanya via WhatsApp
                <span aria-hidden="true" className="ml-2">
                  ↗
                </span>
              </Button>
            </div>
            <div className="mt-10 flex items-center gap-3 text-sm font-medium text-[#765b4b]">
              <span className="flex -space-x-2" aria-hidden="true">
                <span className="grid h-9 w-9 place-items-center rounded-full border-2 border-[#fffaf2] bg-[#f4d18c]">
                  🍫
                </span>
                <span className="grid h-9 w-9 place-items-center rounded-full border-2 border-[#fffaf2] bg-[#f4b99e]">
                  🥟
                </span>
                <span className="grid h-9 w-9 place-items-center rounded-full border-2 border-[#fffaf2] bg-[#dfc8a9]">
                  🍜
                </span>
              </span>
              Dibuat fresh, dinikmati bareng
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-[500px]">
            <div className="absolute -right-4 -top-5 z-10 rounded-2xl bg-[#f6c94e] px-4 py-3 text-center shadow-lg shadow-[#6b341d]/10 sm:-right-7">
              <span className="block text-xs font-bold uppercase tracking-[0.16em] text-[#75321e]">
                Freshly baked
              </span>
              <span className="text-xl font-black text-[#75321e]">with love ♡</span>
            </div>
            <div className="rotate-2 rounded-[2rem] bg-white p-3 shadow-[0_24px_70px_-25px_rgba(93,43,23,0.35)]">
              <div className="aspect-[0.92] overflow-hidden rounded-[1.5rem] bg-[#f1e4d2]">
                <img
                  src={browniesMenu}
                  alt="Pilihan fudgy brownies Jajan Times"
                  className="h-full w-full object-cover object-[50%_48%]"
                />
              </div>
            </div>
            <div className="absolute -bottom-5 -left-4 rounded-2xl border border-[#f1dfc7] bg-white px-5 py-3 shadow-lg shadow-[#6b341d]/10 sm:-left-10">
              <span className="block text-xs font-semibold uppercase tracking-wider text-[#92745e]">
                Bikin harimu
              </span>
              <span className="text-lg font-extrabold text-[#b32624]">lebih manis ✨</span>
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-[#f1e5d4] bg-white/65">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-6 px-5 py-6 sm:grid-cols-4 sm:px-8 lg:px-12 text-center">
          {[
            ['Dibuat fresh', 'Setiap hari'],
            ['Banyak pilihan', 'Manis & gurih'],
            ['Harga bersahabat', 'Mulai dari 3K'],
            ['100% halal & alami', 'Bahan bermutu tanpa pengawet'],
          ].map(([title, subtitle]) => (
            <div key={title} className="text-center sm:text-left">
              <p className="font-extrabold text-[#542d1d]">{title}</p>
              <p className="mt-1 text-sm text-[#92745e]">{subtitle}</p>
            </div>
          ))}
        </div>
      </section>

      <section
        id="menu"
        className="mx-auto max-w-7xl scroll-mt-24 px-5 py-16 sm:px-8 sm:py-24 lg:px-12"
      >
        <div className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between ">
          <div>
            <Badge color="failure" className="mb-3 inline-flex rounded-full px-3 py-1">
              Favorit Jajan Times
            </Badge>
            <h2 className="text-3xl font-black tracking-tight sm:text-4xl">
              Lagi pengen yang mana?
            </h2>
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
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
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
                  ♡
                </span>
              </div>
              <p className="mt-4 font-extrabold text-[#b32624]">{item.price}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="bg-[#68251f] text-white">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-5 py-16 sm:px-8 sm:py-20 lg:grid-cols-[0.9fr_1.1fr] lg:px-12">
          <div>
            <Badge
              color="warning"
              className="mb-4 inline-flex rounded-full px-3 py-1 text-[#68251f]"
            >
              Yang gurih juga ada!
            </Badge>
            <h2 className="text-3xl font-black leading-tight sm:text-4xl">
              Hot kitchen buat nemenin lapar.
            </h2>
            <p className="mt-4 max-w-lg leading-7 text-white/75">
              Mie mentai dan dimsum keju disajikan hangat dengan pilihan level pedas. Pas buat makan
              siang, ngemil sore, atau berbagi bareng teman.
            </p>
            <Button
              href="https://wa.me/6289667723845"
              target="_blank"
              rel="noreferrer"
              color="yellow"
              className="mt-7 rounded-full !bg-[#f6c94e] px-5 py-1 font-bold !text-[#54251d] hover:!bg-[#ffdc72]"
            >
              Pesan sekarang{' '}
              <span aria-hidden="true" className="ml-2">
                ↗
              </span>
            </Button>
          </div>
          <div className="overflow-hidden rounded-[1.75rem] border-4 border-white/15 bg-white p-2 shadow-2xl">
            <img
              src={kitchenMenu}
              alt="Menu hot kitchen Jajan Times: mie mentai dan dimsum keju"
              className="max-h-[460px] w-full rounded-2xl object-cover object-[50%_44%] sm:object-center"
            />
          </div>
        </div>
      </section>

      <footer className="bg-[#fffaf2]">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 px-5 py-8 text-sm text-[#806756] sm:flex-row sm:items-center sm:justify-between sm:px-8 lg:px-12">
          <p>© {new Date().getFullYear()} Jajan Times. Dibuat dengan hati ♡</p>
          <a
            href="https://wa.me/6289667723845"
            target="_blank"
            rel="noreferrer"
            className="font-bold text-[#b32624] hover:text-[#85201c]"
          >
            WhatsApp · 0896-6772-3845
          </a>
        </div>
      </footer>
    </div>
  );
}
