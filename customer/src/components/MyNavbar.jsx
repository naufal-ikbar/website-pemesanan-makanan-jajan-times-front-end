import {
  Button,
  Navbar,
  NavbarBrand,
  NavbarCollapse,
  NavbarLink,
  NavbarToggle,
} from 'flowbite-react';
import logo from '../assets/profile-jajan-times.png';

export function MyNavbar() {
  return (
    <Navbar fluid rounded className="mx-auto max-w-7xl !bg-[#fffaf2] px-5 py-3 sm:px-8 lg:px-12 dark:!bg-[#fffaf2]">
      <NavbarBrand href="/" className="gap-3">
        <img
          src={logo}
          className="h-12 w-12 rounded-full bg-[#47704f] object-contain"
          alt="Logo Jajan Times"
        />
        <span className="self-center whitespace-nowrap text-xl font-extrabold text-[#542d1d]">
          Jajan Times
        </span>
      </NavbarBrand>
      <div className="flex md:order-2">
        <Button
          href="https://wa.me/6289667723845"
          target="_blank"
          rel="noreferrer"
          color="red"
          className="rounded-full !bg-[#b32624] px-4 font-bold !text-white hover:!bg-[#921d1c]"
        >
          Pesan sekarang
        </Button>
        <NavbarToggle />
      </div>
      <NavbarCollapse>
        <NavbarLink href="/" active className="font-semibold text-[#5b3928]">
          Home
        </NavbarLink>
        <NavbarLink href="#menu" className="font-semibold text-[#5b3928]">
          Menu
        </NavbarLink>
        <NavbarLink href="https://www.instagram.com/jajantimes" target="_blank" className="font-semibold text-[#5b3928]">
          Instagram
        </NavbarLink>
      </NavbarCollapse>
    </Navbar>
  );
}
