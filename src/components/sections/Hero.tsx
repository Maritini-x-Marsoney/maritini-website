import Link from "next/link";
import { OptimizedPicture } from "../ui/OptimizedMedia";
import HeroAnnouncement from "./HeroAnnouncement";

export default function Hero() {
  return (
    <section className="relative min-h-screen w-full overflow-hidden bg-[#1A1C22] flex flex-col justify-between pt-24 pb-12">
      {/* High-Performance Hero Background Image */}
      <div className="absolute inset-0 z-0">
        <OptimizedPicture
          avifSrc="/images/livemusic/bg.avif"
          webpSrc="/images/livemusic/bg.webp"
          fallbackSrc="/images/livemusic/bg.jpg"
          alt="Maritini Lounge & Garden Restaurant"
          eager={true}
          className="w-full h-full object-cover opacity-80 brightness-90 contrast-105"
        />

        {/* 1. Left-heavy gradient overlay using Deep Canvas #1A1C22 */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#1A1C22] via-[#1A1C22]/80 to-transparent z-10" />

        {/* 2. Top-to-bottom transition gradient using Deep Canvas #1A1C22 */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#1A1C22]/60 via-transparent to-[#1A1C22] z-10" />
      </div>

      {/* Main Hero Banner Content */}
      <div className="relative z-20 w-full max-w-7xl mx-auto px-6 sm:px-10 lg:px-16 flex-1 flex flex-col justify-center text-left">
        <div className="max-w-4xl">
          {/* Latest What's On poster (hidden when nothing is live) */}
          <HeroAnnouncement />

          <span className="text-[11px] uppercase tracking-[0.25em] text-[#D9823B] font-medium block mb-6">
            Bungoma, Kenya · Something Different
          </span>

          <h1 className="font-serif text-5xl sm:text-7xl md:text-8xl lg:text-[105px] text-[#F5F5F0] leading-[0.98] tracking-tight mb-8 drop-shadow-md">
            Home of <br className="hidden sm:inline" />
            <span className="italic font-normal text-[#F5F5F0]">
              Rhumba.
            </span>
          </h1>

          <p className="text-[#A7A9AD] text-sm sm:text-base md:text-lg max-w-2xl leading-relaxed font-sans mb-10">
            Step into Bungoma's premier lounge for the finer tempos of life, where smooth live Rhumba and relaxed conversation flow as freely as the soft drinks.
          </p>

          <div className="flex flex-wrap items-center gap-6">
            <Link
              href="#booking"
              className="bg-[#D9823B] hover:bg-[#C5702A] text-[#1A1C22] font-bold text-xs uppercase tracking-widest px-8 py-4 rounded-full transition-all shadow-lg"
            >
              Book a table
            </Link>
            <Link
              href="/whats-on"
              className="text-[#A7A9AD] hover:text-[#F5F5F0] font-medium text-xs uppercase tracking-widest transition-colors flex items-center gap-2 group"
            >
              See What's On <span className="group-hover:translate-x-1 transition-transform">→</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}