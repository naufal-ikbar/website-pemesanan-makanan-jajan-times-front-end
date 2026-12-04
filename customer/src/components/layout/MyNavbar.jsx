import {
  Button,
  Navbar,
  NavbarBrand,
  NavbarCollapse,
  NavbarLink,
  NavbarToggle,
} from 'flowbite-react';
import logo from '../../assets/profile-jajan-times.png';

export function MyNavbar() {
  return (
    <Navbar
      fluid
      rounded
      className="mx-auto max-w-7xl px-3 py-3 sm:px-6 lg:px-10 dark:!bg-transparent"
    >
      <NavbarBrand
        href="/"
        className="gap-2.5 rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f0bd3d] sm:gap-3"
      >
        <img
          src={logo}
          className="h-auto w-12 rounded-full shadow-sm border-2 border-[#f0bd3d]  object-contain sm:w-14"
          alt="Logo Jajan Times"
        />
        <span className="self-center whitespace-nowrap text-lg font-extrabold tracking-tight text-[#542d1d] sm:text-xl">
          Jajan Times
        </span>
      </NavbarBrand>
      <div className="flex items-center gap-1.5 sm:gap-2 md:order-3">
        <Button
          href="https://wa.me/6289667723845"
          target="_blank"
          rel="noreferrer"
          color="red"
          className="hidden sm:inline rounded-full !bg-[#b32624] px-3 py-1.5 text-sm font-bold !text-white shadow-sm shadow-[#7b211d]/20 transition duration-200 hover:-translate-y-0.5 hover:!bg-[#8f211f] hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f0bd3d] focus-visible:ring-offset-2 focus-visible:ring-offset-[#fffaf2] sm:px-5 sm:text-base"
        >
          <span>Pesan sekarang</span>
        </Button>
        <NavbarToggle
          aria-label="Buka atau tutup menu navigasi"
          className="
    rounded-xl !p-2.5
    !text-[#74251f]
    !border-2 !border-transparent
    transition-all duration-200
    hover:!bg-[#f4e5cf]
    hover:!text-[#a62622]
    focus:!outline-none
    focus:!ring-0
    focus:!border-[#f0bd3d]
    md:hidden
  "
        />
      </div>
      <NavbarCollapse className="mt-3 basis-full rounded-2xl border border-[#efdfca] bg-[#fffaf2] p-2 pb-3 shadow-sm shadow-[#542d1d]/10 md:order-2 md:mt-0 md:basis-auto md:border-0 md:bg-transparent md:p-0 md:shadow-none md:!flex">
        
        <NavbarLink
          href="/"
          active
          className="!rounded-xl !border-2 !border-transparent !bg-transparent !px-4 !py-2.5 !font-bold !text-[#5b3928] transition duration-200 active:!bg-[#f0d7a8] hover:!text-[#7e211d] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#d9a62e] md:!px-4 md:!py-2     active:!border-[#f0bd3d]
    active:!bg-[#f5e6ca]"
        >
          Home
        </NavbarLink>
        <NavbarLink
          href="#menu"
          className="
    !rounded-xl
     !border-2
    !border-transparent
    !px-4 !py-2.5
    !font-semibold
    !text-[#5b3928]
    transition duration-200

    hover:!bg-[#f5e6ca]
    hover:!text-[#9e2822]

    focus:!border-[#f0bd3d]
    focus:!bg-[#f5e6ca]
    focus:!outline-none

    active:!border-[#f0bd3d]
    active:!bg-[#f5e6ca]

    md:!px-4 md:!py-2
  "
        >
          Menu
        </NavbarLink>
        <NavbarLink
          href="https://www.instagram.com/jajantimes"
          target="_blank"
          rel="noreferrer"
          className="!rounded-xl !border-2 !border-transparent !px-4 !py-2.5 !font-semibold !text-[#5b3928] transition duration-200 hover:!bg-[#f5e6ca] hover:!text-[#9e2822] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#d9a62e] focus:!outline-none focus:!border-[#f0bd3d] focus:!bg-[#f5e6ca] active:!border-[#f0bd3d] active:!bg-[#f5e6ca] md:!px-4 md:!py-2"
        >
          Testimoni
        </NavbarLink>
        <NavbarLink
          href="https://www.instagram.com/jajantimes"
          target="_blank"
          rel="noreferrer"
          className="!rounded-xl !border-2 !border-transparent  !px-4 !py-2.5 !font-semibold !text-[#5b3928] transition duration-200 hover:!bg-[#f5e6ca] hover:!text-[#9e2822] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#d9a62e] focus:!outline-none focus:!border-[#f0bd3d] focus:!bg-[#f5e6ca] active:!border-[#f0bd3d] active:!bg-[#f5e6ca] md:!px-4 md:!py-2"
        >
          Keranjang
        </NavbarLink>
        <NavbarLink
          href="https://www.instagram.com/jajantimes"
          target="_blank"
          rel="noreferrer"
          className="!rounded-xl !border-2 !border-transparent !px-4 !py-2.5 !font-semibold !text-[#5b3928] transition duration-200 hover:!bg-[#f5e6ca] hover:!text-[#9e2822] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#d9a62e] focus:!outline-none focus:!border-[#f0bd3d] focus:!bg-[#f5e6ca] active:!border-[#f0bd3d] active:!bg-[#f5e6ca] md:!px-4 md:!py-2"
        >
          Lokasi
        </NavbarLink>
        <Button
          href="https://wa.me/6289667723845"
          target="_blank"
          rel="noreferrer"
          color="red"
          className="sm:hidden rounded-full !bg-[#b32624] px-3 py-1.5 text-sm font-bold !text-white shadow-sm shadow-[#7b211d]/20 transition duration-200 hover:-translate-y-0.5 hover:!bg-[#8f211f] hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f0bd3d] focus-visible:ring-offset-2 focus-visible:ring-offset-[#fffaf2] sm:px-5 sm:text-base"
        >
          <span>Pesan sekarang</span>
        </Button>
      </NavbarCollapse>
    </Navbar>
  );
}
