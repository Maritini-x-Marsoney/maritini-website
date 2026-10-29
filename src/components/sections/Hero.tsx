import Link from "next/link";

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
    <section className="relative min-h-screen w-full bg-black flex flex-col justify-between overflow-hidden">
      {/* Top Header / Navigation */}
      <header className="relative z-20 w-full px-6 md:px-12 py-8 flex items-center justify-between">
        {/* Brand Logo */}
        <Link href="/" className="flex flex-col group">
          <span className="font-serif text-2xl font-bold tracking-tight text-white leading-none">
            Maritini
          </span>
          <span className="text-[8px] uppercase tracking-[0.18em] text-[#D4AF37] font-sans mt-1">
            Lounge & Garden
          </span>
        </Link>

        {/* Navigation Anchors */}
        <nav className="hidden md:flex items-center space-x-10">
          {navLinks.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              className="text-[11px] uppercase tracking-[0.2em] text-[#A3A3A3] hover:text-white transition-colors duration-200"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Primary CTA */}
        <Link
          href="#booking"
          className="bg-[#D9823B] hover:bg-[#C5702A] text-black font-semibold text-[11px] uppercase tracking-[0.15em] px-8 py-3 rounded-full transition-all duration-200"
        >
          Book Now
        </Link>
      </header>

      {/* Main Hero Banner Content */}
      <div className="relative z-10 w-full px-6 md:px-16 flex-1 flex flex-col justify-center max-w-7xl mx-auto">
        <div className="w-full max-w-[900px] mb-4">
          {/* Subtitle / Tagline placement from Figma */}
          <span className="inline-block text-[11px] uppercase tracking-[0.3em] text-[#D4AF37] font-medium mb-8">
            Bungoma, Kenya — Est. with Love
          </span>

          <h1 className="font-serif text-[64px] sm:text-[90px] md:text-[120px] text-white leading-[0.9] tracking-tight mb-8">
            Your home <br />
            <span className="italic font-normal">away from home.</span>
          </h1>

          <p className="text-[#A3A3A3] text-sm md:text-base max-w-[540px] leading-relaxed font-sans mb-12">
            Authentic Kenyan food, signature cocktails, a spacious open-air garden, live entertainment, and nearby stays - Maritini is Bungoma's place to unwind.
          </p>

          <div className="flex flex-row items-center gap-8">
            <Link
              href="#rooms"
              className="bg-[#D9823B] hover:bg-[#C5702A] text-black font-semibold text-[11px] uppercase tracking-[0.15em] px-9 py-4 rounded-full transition-all duration-200"
            >
              Reserve a Room
            </Link>
            <Link
              href="#events"
              className="text-[#D9823B] hover:text-[#C5702A] font-medium text-[11px] uppercase tracking-[0.15em] transition-colors duration-200 flex items-center gap-2 group"
            >
              See Weekend Events <span className="group-hover:translate-x-1 transition-transform duration-200">→</span>
            </Link>
          </div>
        </div>
      </div>

      {/* Ambient Visual Indicator bottom-left */}
      <div className="absolute bottom-8 left-6 md:left-12 z-20 flex items-center justify-center w-8 h-8 rounded-full border border-neutral-800 text-xs text-neutral-500 font-sans select-none">
        N
      </div>
    </section>
  );
}
