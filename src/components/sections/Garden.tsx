import Link from "next/link";
import { OptimizedPicture } from "@/components/ui/OptimizedMedia";

export default function Garden() {
  return (
    <section id="garden" className="bg-[#24272E] py-24 px-6 lg:px-12 border-b border-white/10 select-none">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Left Column: Details & CTAs */}
        <div className="lg:col-span-6 text-left">
          <span className="text-[11px] uppercase tracking-[0.25em] text-[#D9823B] font-medium block mb-2">
            The Garden
          </span>
          <h2 className="font-serif text-4xl md:text-6xl text-[#F5F5F0] leading-tight mb-4">
            Step outside. <br />
            <span className="italic font-normal text-[#F5F5F0]">Breathe.</span>
          </h2>
          <p className="text-[#A7A9AD] text-sm md:text-base leading-relaxed mb-6 font-light">
            Our spacious garden restaurant and beer terrace are where Bungoma slows down. Settle into shaded seating, enjoy a meal under open skies, or simply do nothing at all.
          </p>
          <p className="text-[#A7A9AD] text-sm md:text-base leading-relaxed mb-8 font-light">
            The garden hosts live entertainment, EPL match days, weekend nyama choma, and private celebrations, with ample on-site parking for guests.
          </p>

          <div className="flex flex-wrap items-center gap-4">
            <Link
              href="#events"
              className="bg-[#D9823B] hover:bg-[#C5702A] text-[#1A1C22] font-bold text-xs uppercase tracking-widest px-7 py-3.5 rounded-full transition-all shadow-md"
            >
              See Weekend Events
            </Link>
            <Link
              href="#booking"
              className="border border-white/10 hover:border-[#61656E] text-[#F5F5F0] hover:bg-[#30333B]/40 text-xs uppercase tracking-widest px-7 py-3.5 rounded-full transition-all"
            >
              Book a Private Event
            </Link>
          </div>
        </div>

        {/* Right Column: Multi-Format Optimized Image Banner */}
        <div className="lg:col-span-6 relative aspect-[4/5] rounded-3xl overflow-hidden border border-white/10 shadow-xl">
          <OptimizedPicture
            avifSrc="/images/garden/garden.avif"
            webpSrc="/images/garden/garden.webp"
            fallbackSrc="/images/garden/garden.jpg"
            alt="Spacious open-air garden at Maritini Lounge"
            eager={false}
            className="w-full h-full object-cover"
          />
        </div>
      </div>
    </section>
  );
}