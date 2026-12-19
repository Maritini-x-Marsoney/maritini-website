"use client";

import { useState, useEffect } from "react";
import type { MouseEvent } from "react";
import { createPortal } from "react-dom";
import Link from "next/link";
import Image from "next/image";
import { siteConfig } from "@/config/siteData";

const HEADER_HEIGHT = 80;

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 50);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Lock page scroll while the menu is open
  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.documentElement.style.overflow = "";
      document.body.style.overflow = "";
    };
  }, [open]);

  // Close on Escape / when resized to desktop
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const onResize = () => window.innerWidth >= 768 && setOpen(false);
    window.addEventListener("keydown", onKey);
    window.addEventListener("resize", onResize);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onResize);
    };
  }, [open]);

  // Section links ("#menu", "/#booking"): unlock scroll first, then scroll
  const handleNavClick = (e: MouseEvent<HTMLAnchorElement>, href: string) => {
    setOpen(false);
    const i = href.indexOf("#");
    if (i === -1) return;
    const path = href.slice(0, i);
    const id = href.slice(i + 1);
    if (path && path !== window.location.pathname) return;
    const target = document.getElementById(id);
    if (!target) return;
    e.preventDefault();
    document.documentElement.style.overflow = "";
    document.body.style.overflow = "";
    requestAnimationFrame(() => {
      const top = target.getBoundingClientRect().top + window.scrollY - HEADER_HEIGHT;
      window.scrollTo({ top, behavior: "smooth" });
      window.history.pushState(null, "", `#${id}`);
    });
  };

  // "Home" in the phone menu: on the home page, glide back to the top; elsewhere, go to "/"
  const handleHomeClick = (e: MouseEvent<HTMLAnchorElement>) => {
    setOpen(false);
    if (window.location.pathname !== "/") return;
    e.preventDefault();
    document.documentElement.style.overflow = "";
    document.body.style.overflow = "";
    requestAnimationFrame(() => {
      window.scrollTo({ top: 0, behavior: "smooth" });
      window.history.pushState(null, "", "/");
    });
  };

  const toggle = () => setOpen((prev) => !prev);

  const hamburgerIcon = (isOpen: boolean) => (
    <svg width="24" height="24" fill="none" stroke="currentColor" viewBox="0 0 24 24" style={{ pointerEvents: "none" }}>
      {isOpen ? (
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
      ) : (
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
      )}
    </svg>
  );

  /*
   * The drawer is rendered straight into <body> with a portal.
   * That means no parent wrapper (page transitions, transforms, overflow-hidden,
   * z-index layers in layout.tsx) can hide it, clip it or sit on top of it.
   * Its show/hide styles are inline, so they can't be purged or overridden by CSS.
   * It has its own close button, so closing never depends on the header button.
   */
  const drawer = (
    <div
      id="mobile-menu"
      role="dialog"
      aria-modal="true"
      aria-hidden={!open}
      className="flex md:hidden flex-col justify-center"
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        width: "100vw",
        height: "100dvh",
        backgroundColor: "#1A1C22",
        zIndex: 2147483646,
        padding: "0 2rem",
        opacity: open ? 1 : 0,
        visibility: open ? "visible" : "hidden",
        pointerEvents: open ? "auto" : "none",
        transform: open ? "translateY(0)" : "translateY(-16px)",
        transition: "opacity 300ms ease, transform 300ms ease, visibility 300ms",
      }}
    >
      {/* Close button inside the drawer */}
      <button
        type="button"
        onClick={() => setOpen(false)}
        aria-label="Close menu"
        style={{
          position: "absolute",
          top: 20,
          right: 16,
          padding: 8,
          color: "#F5F5F0",
          background: "transparent",
          border: "none",
          cursor: "pointer",
          touchAction: "manipulation",
        }}
      >
        {hamburgerIcon(true)}
      </button>

      <nav className="flex flex-col space-y-6 text-center w-full max-w-xs mx-auto">
        {/* Home: phone menu only (on desktop the logo does this) */}
        <Link
          href="/"
          onClick={handleHomeClick}
          tabIndex={open ? 0 : -1}
          className="block text-base uppercase tracking-[0.2em] font-medium text-[#F5F5F0] hover:text-[#D9823B] transition-colors py-2"
        >
          Home
        </Link>

        {siteConfig.navLinks.map((link) => (
          <Link
            key={link.label}
            href={link.href}
            onClick={(e) => handleNavClick(e, link.href)}
            tabIndex={open ? 0 : -1}
            className="block text-base uppercase tracking-[0.2em] font-medium text-[#F5F5F0] hover:text-[#D9823B] transition-colors py-2"
          >
            {link.label}
          </Link>
        ))}

        <a
          href="/#booking"
          onClick={(e) => handleNavClick(e, "/#booking")}
          tabIndex={open ? 0 : -1}
          className="block text-center bg-[#D9823B] text-[#1A1C22] font-bold text-xs uppercase tracking-widest py-4 rounded-full mt-8 shadow-lg"
        >
          Book Now
        </a>
      </nav>
    </div>
  );

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 transition-all duration-300 ${
          isScrolled
            ? "bg-[#1A1C22]/95 backdrop-blur-md border-b border-white/10 shadow-lg"
            : "bg-transparent border-b border-transparent"
        }`}
        style={{ zIndex: 2147483645 }}
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-12 h-20 flex items-center justify-between">
          <Link href="/" className="flex items-center" onClick={() => setOpen(false)}>
            <Image
              src="/images/Maritini logo.png"
              alt="Maritini Lounge & Garden Logo"
              width={240}
              height={66}
              priority
              className="h-14 lg:h-16 w-auto object-contain"
            />
          </Link>

          <nav className="hidden md:flex items-center space-x-8">
            {siteConfig.navLinks.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className="text-xs uppercase tracking-widest text-[#A7A9AD] hover:text-[#F5F5F0] transition-colors font-medium"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="hidden md:block">
            <a
              href="/#booking"
              onClick={(e) => handleNavClick(e, "/#booking")}
              className="bg-[#D9823B] hover:bg-[#C5702A] text-[#1A1C22] font-bold text-xs uppercase tracking-widest px-6 py-2.5 rounded-full transition-all shadow-md inline-block"
            >
              Book Now
            </a>
          </div>

          {/* Hamburger: big tap area, always on top */}
          <button
            type="button"
            onClick={toggle}
            className="flex md:hidden items-center justify-center"
            aria-label="Open menu"
            aria-expanded={open}
            aria-controls="mobile-menu"
            style={{
              position: "relative",
              zIndex: 1,
              width: 48,
              height: 48,
              marginRight: -8,
              color: "#F5F5F0",
              background: "transparent",
              border: "none",
              cursor: "pointer",
              touchAction: "manipulation",
              WebkitTapHighlightColor: "transparent",
            }}
          >
            {hamburgerIcon(false)}
          </button>
        </div>
      </header>

      {mounted && createPortal(drawer, document.body)}
    </>
  );
}