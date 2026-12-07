// import { Badge, Button } from 'flowbite-react';
import { Badge} from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import brownies from '../../assets/brownies.webp';
import ScrollReveal from './ScrollReveal.jsx';
import { Link } from 'react-router-dom';

function HeroSection() {
  return (
          <section className="relative isolate">
            <div className="absolute -left-24 top-12 -z-10 h-72 w-72 rounded-full bg-[#f7d88e]/35 blur-3xl" />
            <div className="absolute -right-20 bottom-0 -z-10 h-80 w-80 rounded-full bg-[#f2b7a0]/30 blur-3xl" />
            <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 pb-16 pt-12 sm:px-8 sm:pb-24 sm:pt-20 lg:grid-cols-[1.05fr_0.95fr] lg:px-12">
              <ScrollReveal
                className="max-w-2xl"
                animation="animate-fade-in-up animate-duration-1000 animate-ease-out"
              >
                <Badge
                  className="mb-6 inline-flex rounded-full bg-[#FCD34D] px-3 py-1 text-[#8a351f] font-semibold"
                >
                  Camilan rumahan, dibuat sepenuh hati
                </Badge>
                <h2 className="text-5xl font-black leading-[1.05] tracking-tight sm:text-6xl lg:text-7xl">
                  Teman terbaik
                  <span className="block text-[#b32624]">di setiap gigitan.</span>
                </h2>
                <p className="mt-6 max-w-xl text-lg leading-8 text-[#765b4b] sm:text-xl">
                  Dari fudgy brownies sampai yang gurih dan hangat, selalu ada jajanan enak untuk
                  menemani harimu.
                </p>
                <div className="mt-8 flex flex-wrap gap-3">
                  <Link
                    to="/menu"
                    color="red"
                    className="rounded-full !bg-[#b32624] px-5 py-1 text-base font-bold !text-white hover:!bg-[#921d1c]"
                  >
                    Lihat menu
                    <span aria-hidden="true" className="ml-2">
                      ↗️
                    </span>
                  </Link>
                  <Button
                    to="https://wa.me/6289667723845"
                    target="_blank"
                    rel="noreferrer"
                    color="light"
                    className="rounded-full border border-[#ead9c5] !bg-white/80 px-5 py-1 text-base font-bold !text-[#075E54] hover:!bg-[#fff3df] hover:!border-[#b32624]"
                  >
                    Tanya via WhatsApp
                    <span aria-hidden="true">
                      ↗️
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
              </ScrollReveal>
    
              <ScrollReveal
                className="relative mx-auto w-full max-w-[500px]"
                animation="animate-zoom-in animate-duration-1000 animate-ease-out animate-delay-150"
              >
                <div className="absolute -right-4 -top-5 z-10 rounded-2xl bg-[#f6c94e] px-4 py-3 text-center shadow-lg shadow-[#6b341d]/10 sm:-right-7">
                  <span className="block text-xs font-bold uppercase tracking-[0.16em] text-[#75321e]">
                    Freshly baked
                  </span>
                  <span className="text-xl font-black text-[#75321e]">with love ♡</span>
                </div>
                <div className="rotate-2 rounded-[2rem] bg-white p-3 shadow-[0_24px_70px_-25px_rgba(93,43,23,0.35)]">
                  <div className="aspect-[0.92] overflow-hidden rounded-[1.5rem] bg-[#f1e4d2]">
                    <img
                      src={brownies}
                      alt="gambar brownies cokelat"
                      loading="lazy"
                      width="750"
                      height="1000"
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
              </ScrollReveal>
            </div>
          </section>
  )
}

export default HeroSection;