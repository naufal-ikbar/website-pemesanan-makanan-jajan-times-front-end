import welcomeCustomer from '../../assets/welcome-customer.webp';
import { ArrowRight } from 'lucide-react';
import ScrollReveal from './ScrollReveal.jsx';
import { Link } from 'react-router-dom';

function WelcomeSection() {
  return (
    <section className="relative isolate overflow-hidden px-5 pb-3 pt-7 sm:px-8 sm:pb-6 sm:pt-10 lg:px-12 lg:pt-14">
      <div className="pointer-events-none absolute -right-24 top-0 -z-10 h-72 w-72 rounded-full bg-[#f6c94e]/20 blur-3xl" />
      <div className="pointer-events-none absolute -left-28 bottom-0 -z-10 h-64 w-64 rounded-full bg-[#f2b7a0]/20 blur-3xl" />
      <div className="relative mx-auto grid max-w-7xl grid-cols-[1fr] items-center gap-2 sm:grid-cols-[1.2fr_0.8fr] sm:gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:gap-12">
        <ScrollReveal
          className="relative z-10 py-5 sm:py-8 lg:py-12 max-sm:flex max-sm:flex-col max-sm:items-center max-sm:text-center"
          animation="animate-fade-in-up animate-duration-1000 animate-ease-out"
        >
          <p className="mb-3 text-[11px] font-extrabold uppercase tracking-[0.18em] text-[#9b6b32] sm:mb-5 sm:text-xs">
            Manisnya hari dimulai di sini <span className="text-[#b32624]">✦</span>
          </p>
          <h1 className="max-w-2xl text-[1.65rem] font-black leading-[1.08] tracking-tight text-[#542d1d] sm:text-4xl lg:text-6xl">
            Selamat Datang di<span className="mt-1 block text-[#b32624] sm:mt-2">Jajan Times!</span>
          </h1>
          <p className="mt-3 max-w-xl text-xs leading-5 text-[#765b4b] sm:mt-5 sm:text-base sm:leading-7 lg:text-lg">
            Temukan camilan favoritmu—dibuat fresh, disajikan dengan hati.
          </p>
          <Link
            to="/menu"
            className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-[#b32624] px-3.5 py-2.5 text-xs font-bold text-white shadow-md shadow-[#7b211d]/20 transition duration-200 hover:-translate-y-0.5 hover:bg-[#8f211f] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f0bd3d] focus-visible:ring-offset-2 focus-visible:ring-offset-[#fffaf2] sm:mt-6 sm:gap-2 sm:px-5 sm:py-3 sm:text-sm"
          >
            Jelajahi menu <ArrowRight aria-hidden="true" size={16} />
          </Link>
        </ScrollReveal>
        <ScrollReveal
          className="relative flex h-full min-h-44 items-end justify-center sm:min-h-64 lg:min-h-96"
          animation="animate-bounce-fade-in animate-duration-1100 animate-ease-out animate-delay-150"
        >
          <div className="absolute bottom-3 right-1/2 h-3/4 w-4/5 translate-x-1/2 rounded-full bg-[#efc5a5]/35 blur-3xl" />
          <span
            className="absolute right-1 top-5 z-20 rotate-12 text-lg text-[#b32624] sm:right-8 sm:top-8 sm:text-3xl"
            aria-hidden="true"
          >
            ❤️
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
            width="460"
            height="542"
            className="relative z-10 max-h-80 w-full object-contain object-bottom lg:max-h-100"
          />
        </ScrollReveal>
      </div>
    </section>
  );
}

export default WelcomeSection;
