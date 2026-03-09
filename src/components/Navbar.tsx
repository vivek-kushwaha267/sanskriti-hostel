"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";

const navLinks = [
  { name: "Home", href: "/" },
  { name: "About", href: "/about" },
  { name: "Rooms & Gallery", href: "/rooms" },
  { name: "Facilities", href: "/facilities" },
  { name: "Rules", href: "/rules" },
  { name: "Contact", href: "/contact" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <header
        className={`fixed w-full z-50 transition-all duration-300 ${
          scrolled
            ? "bg-[#FFF9F0]/95 shadow-md backdrop-blur"
            : "bg-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 h-[70px] flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="text-xl font-semibold text-[#2D2A26]">
            Sanskriti
          </Link>

          {/* Desktop Menu */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => {
              const active = pathname === link.href;

              return (
                <Link
                  key={link.name}
                  href={link.href}
                  className={`relative font-medium transition ${
                    active
                      ? "text-[#C25E3A]"
                      : "text-[#4A5568] hover:text-[#C25E3A]"
                  }`}
                >
                  {link.name}

                  {active && (
                    <span className="absolute -bottom-2 left-0 w-full h-[2px] bg-[#C25E3A]" />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* CTA Button */}
          <div className="hidden md:block">
            <Link
              href="/booking"
              className="relative inline-block overflow-hidden px-6 py-2 rounded-lg border border-[#C25E3A] text-[#C25E3A] font-medium before:absolute before:inset-0 before:bg-[#C25E3A] before:translate-x-[-100%] before:transition-transform before:duration-300 hover:before:translate-x-0 hover:text-white before:-z-10"
            >
              Book Now
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-[#2D2A26]"
            onClick={() => setMobileOpen(true)}
          >
            <Menu size={28} />
          </button>
        </div>
      </header>

      {/* Mobile Sidebar */}
      <div
        className={`fixed top-0 right-0 h-full w-[280px] bg-[#FFF9F0] shadow-xl z-50 transform transition-transform duration-300 ${
          mobileOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between p-6 border-b border-[#E5D9CC]">
          <h2 className="text-lg font-semibold text-[#2D2A26]">Menu</h2>

          <button onClick={() => setMobileOpen(false)}>
            <X size={26} />
          </button>
        </div>

        <nav className="flex flex-col gap-6 p-6">
          {navLinks.map((link) => {
            const active = pathname === link.href;

            return (
              <Link
                key={link.name}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className={`text-lg font-medium ${
                  active
                    ? "text-[#C25E3A]"
                    : "text-[#4A5568] hover:text-[#C25E3A]"
                }`}
              >
                {link.name}
              </Link>
            );
          })}

          {/* Mobile Button */}
          <Link
            href="/booking"
            className="mt-4 bg-[#C25E3A] text-white text-center py-3 rounded-lg shadow-md hover:bg-[#A7583C] transition"
          >
            Book Now
          </Link>
        </nav>
      </div>

      {/* Overlay */}
      {mobileOpen && (
        <div
          className="fixed inset-0 bg-black/30 z-40"
          onClick={() => setMobileOpen(false)}
        />
      )}
    </>
  );
}
