import Link from "next/link";
import Image from "next/image";

export default function Hero() {
  const navLinks = [
    { label: "Rooms", href: "#rooms" },
    { label: "The Bar", href: "#bar" },
    { label: "Menu", href: "#menu" },
    { label: "Garden", href: "#garden" },
    { label: "Live Music", href: "#events" },
    { label: "Events", href: "#events" },
  ];

  return (
    <section className="relative min-h-screen w-full overflow-hidden bg-[#0A0A0A] flex flex-col justify-between">
      {/* Dark Ambient Background Visual Overlay */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/garden/hero-bg.jpg"
          alt="Mairitini Lounge Garden"
          fill
          priority
          className="object-cover opacity-30 brightness-75 contrast-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A] via-[#0A0A0A]/40 to-[#0A0A0A]/60" />
      </div>

      {/* Top Header / Navigation Overlay */}
      <header className="relative z-20 w-full max-w-7xl mx-auto px-6 lg:px-12 py-6 flex items-center justify-between">
        {/* Brand Logo & Tagline */}
        <div className="flex flex-col">
          <span className="text-[10px] uppercase tracking-[0.25em] text-[#D9823B] font-medium mb-1">
            Bungoma, Kenya · Est. with Love
          </span>
          <Link href="/" className="font-serif text-3xl font-bold tracking-tight text-[#D9823B]">
            Maritini
          </Link>
        </div>

        {/* Navigation Anchors */}
        <nav className="hidden md:flex items-center space-x-8">
          {navLinks.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              className="text-xs uppercase tracking-widest text-[#A3A3A3] hover:text-[#F5F5F0] transition-colors"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Primary CTA */}
        <Link
          href="#booking"
          className="bg-[#D9823B] hover:bg-[#C5702A] text-[#0A0A0A] font-bold text-xs uppercase tracking-widest px-6 py-2.5 rounded-full transition-all shadow-md"
        >
          Book Now
        </Link>
      </header>

      {/* Main Hero Banner Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-12 py-16 flex-1 flex flex-col justify-center">
        <div className="max-w-3xl">
          <h1 className="font-serif text-6xl sm:text-7xl lg:text-9xl text-[#F5F5F0] leading-[0.95] tracking-tight mb-8">
            Your home <br />
            <span className="italic font-normal text-[#F5F5F0]">away from home.</span>
          </h1>

          <p className="text-[#A3A3A3] text-sm sm:text-base max-w-xl leading-relaxed font-sans mb-10">
            Authentic Kenyan food, signature cocktails, a spacious open-air garden, live entertainment, and nearby stays - Maritini is Bungoma's place to unwind.
          </p>

          <div className="flex flex-wrap items-center gap-6">
            <Link
              href="#rooms"
              className="bg-[#D9823B] hover:bg-[#C5702A] text-[#0A0A0A] font-bold text-xs uppercase tracking-widest px-8 py-3.5 rounded-full transition-all shadow-lg"
            >
              Reserve a Room
            </Link>
            <Link
              href="#events"
              className="text-[#A3A3A3] hover:text-[#F5F5F0] font-medium text-xs uppercase tracking-widest transition-colors flex items-center gap-2 group"
            >
              See Weekend Events <span className="group-hover:translate-x-1 transition-transform">→</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}