"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { siteConfig } from "@/config/siteData";

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Prevent background scrolling when menu drawer is open
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileMenuOpen]);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          mobileMenuOpen
            ? "bg-[#1A1C22] border-b border-white/10"
            : isScrolled
            ? "bg-[#1A1C22]/95 backdrop-blur-md border-b border-white/10 shadow-lg"
            : "bg-transparent border-b border-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-12 h-20 flex items-center justify-between">
          {/* Brand Logo Container */}
          <Link
            href="/"
            className="flex items-center"
            onClick={() => setMobileMenuOpen(false)}
          >
            <Image
              src="/images/Maritini logo.png"
              alt="Maritini Lounge & Garden Logo"
              width={240}
              height={66}
              priority={true}
              className="h-14 lg:h-16 w-auto object-contain transition-transform"
            />
          </Link>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center space-x-8">
            {siteConfig.navLinks.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className="text-xs uppercase tracking-widest text-[#A7A9AD] hover:text-[#F5F5F0] transition-colors font-medium"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Desktop CTA Button */}
          <div className="hidden md:block">
            <a
              href="/#booking"
              className="bg-[#D9823B] hover:bg-[#C5702A] text-[#1A1C22] font-bold text-xs uppercase tracking-widest px-6 py-2.5 rounded-full transition-all shadow-md inline-block"
            >
              Book Now
            </a>
          </div>

          {/* Mobile Hamburger Button */}
          <button
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="md:hidden text-[#F5F5F0] p-2 -mr-2 focus:outline-none cursor-pointer touch-manipulation"
            aria-label="Toggle menu"
            aria-expanded={mobileMenuOpen}
            type="button"
          >
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              {mobileMenuOpen ? (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              ) : (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              )}
            </svg>
          </button>
        </div>
      </header>

      {/* Mobile Drawer moved OUTSIDE <header> so backdrop-blur never traps it */}
      <div
        className={`fixed inset-0 h-dvh bg-[#1A1C22] z-40 flex flex-col justify-center px-8 transition-all duration-300 md:hidden ${
          mobileMenuOpen
            ? "opacity-100 translate-y-0 pointer-events-auto visible"
            : "opacity-0 -translate-y-4 pointer-events-none invisible"
        }`}
      >
        <div className="flex flex-col space-y-6 text-center w-full max-w-xs mx-auto pt-16">
          {siteConfig.navLinks.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              className="block text-base uppercase tracking-[0.2em] font-medium text-[#F5F5F0] hover:text-[#D9823B] transition-colors py-2"
            >
              {link.label}
            </Link>
          ))}

          {/* Mobile CTA Button */}
          <a
            href="/#booking"
            onClick={() => setMobileMenuOpen(false)}
            className="block text-center bg-[#D9823B] text-[#1A1C22] font-bold text-xs uppercase tracking-widest py-4 rounded-full mt-8 shadow-lg"
          >
            Book Now
          </a>
        </div>
      </div>
    </>
  );
}