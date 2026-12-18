import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { Button } from '../ui/button.jsx';
import useCart from '../../hooks/useCart.js';
import logo from '../../assets/logo_jajan_times.webp';

const linkClassName =
  'block rounded-xl border-2 border-transparent px-4 py-2.5 font-semibold text-[#5b3928] transition duration-200 hover:!bg-[#f5e6ca] hover:!text-[#9e2822] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#d9a62e] focus:border-[#f0bd3d] focus:bg-[#f5e6ca] active:!border-[#f0bd3d] active:!bg-[#f5e6ca] md:py-2';

const orderButtonClassName =
  'rounded-full bg-[#b32624]! px-3 py-1.5 text-sm font-bold text-white! shadow-sm shadow-[#7b211d]/20 transition duration-200 hover:-translate-y-0.5 hover:bg-[#8f211f]! hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f0bd3d] focus-visible:ring-offset-2 focus-visible:ring-offset-[#fffaf2] sm:px-5 sm:text-base';

export default function Navbar() {
  const { pathname } = useLocation();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { itemCount } = useCart();

  const closeMenu = () => setIsMenuOpen(false);

  return (
    <nav className="mx-auto flex max-w-7xl flex-wrap items-center justify-between px-3 py-3 sm:px-6 lg:px-10 dark:bg-transparent!">
      <Link
        to="/"
        onClick={closeMenu}
        className="flex items-center gap-2.5 rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f0bd3d] sm:gap-3"
      >
        <img
          src={logo}
          className="h-auto w-12 sm:w-15 rounded-full border-2 border-[#f0bd3d] object-contain shadow-sm"
          alt="Logo Jajan Times"
          width="80"
          height="80"
        />
        <span className="self-center whitespace-nowrap text-lg font-extrabold tracking-tight text-[#542d1d] sm:text-xl">
          Jajan Times
        </span>
      </Link>

      <div className="flex items-center gap-1.5 sm:gap-2 md:order-3">
        <Link
          to="/menu"
          render={<a href="https://wa.me/6289667723845" target="_blank" rel="noreferrer" />}
          className={`hidden sm:inline-flex ${orderButtonClassName}`}
        >
          Pesan sekarang
        </Link>
        <Button
          type="button"
          variant="ghost"
          size={30}
          aria-label={isMenuOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'}
          aria-expanded={isMenuOpen}
          aria-controls="primary-navigation"
          onClick={() => setIsMenuOpen((open) => !open)}
          className="rounded-xl p-1.5! text-[#74251f]! border-2! border-transparent! transition-all duration-200 hover:bg-[#f4e5cf]! hover:text-[#a62622]! focus:outline-none! focus:ring-0! focus:border-[#f0bd3d]! md:hidden text-lg"
        >
          {isMenuOpen ? (
            <X aria-hidden="true" className="w-6! h-auto!" />
          ) : (
            <Menu aria-hidden="true" className="w-6! h-auto!" />
          )}
        </Button>
      </div>

      <div
        id="primary-navigation"
        className={`${isMenuOpen ? 'flex' : 'hidden'} mt-3 basis-full flex-col gap-1 rounded-2xl border border-[#efdfca] bg-[#fffaf2] p-2 pb-3 shadow-sm shadow-[#542d1d]/10 md:order-2 md:mt-0 md:flex md:basis-auto md:flex-row md:items-center md:gap-0 md:border-0 md:bg-transparent md:p-0 md:pb-0 md:shadow-none`}
      >
        <Link
          to="/"
          onClick={closeMenu}
          aria-current={pathname === '/' ? 'page' : undefined}
          className={`${linkClassName} ${pathname === '/' ? 'rounded-xl! bg-transparent! font-bold! text-[#5b3928]! active:!bg-[#f0d7a8]!' : ''}`}
        >
          Home
        </Link>
        <Link
          to="/menu"
          onClick={closeMenu}
          aria-current={pathname === '/menu' ? 'page' : undefined}
          className={linkClassName}
        >
          Menu
        </Link>
        <Link
          to="/rekomendasi"
          onClick={closeMenu}
          aria-current={pathname === '/rekomendasi' ? 'page' : undefined}
          className={linkClassName}
        >
          Rekomendasi
        </Link>
        <Link
          to="/keranjang"
          onClick={closeMenu}
          aria-current={pathname === '/keranjang' ? 'page' : undefined}
          className={`${linkClassName} inline-flex items-center gap-2`}
        >
          Keranjang
          <span className="inline-flex min-w-5 items-center justify-center rounded-full bg-[#b32624] px-1.5 py-0.5 text-xs font-bold text-white">
            {itemCount}
          </span>
        </Link>
        <Link to="/lokasi" className={linkClassName}>
          Lokasi
        </Link>
        <Link to="/menu" className={`sm:hidden ${orderButtonClassName}`}>
          Pesan sekarang
        </Link>
      </div>
    </nav>
  );
}
