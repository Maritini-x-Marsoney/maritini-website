import Link from "next/link";
import { OptimizedPicture } from "@/components/ui/OptimizedMedia";

export default function Garden() {
  return (
    <section 
      id="garden" 
      className="bg-[#24272E] lg:h-[75vh] min-h-[600px] flex items-center py-16 lg:py-0 px-6 lg:px-12 border-b border-white/10 select-none overflow-hidden"
    >
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center w-full">
        {/* Left Column: Details & CTAs */}
        <div className="lg:col-span-6 text-left flex flex-col justify-center">
          <span className="text-[11px] uppercase tracking-[0.25em] text-[#D9823B] font-medium block mb-2">
            The Garden
          </span>
          <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl text-[#F5F5F0] leading-tight mb-4">
            Step outside. <br />
            <span className="italic font-normal text-[#F5F5F0]">Breathe.</span>
          </h2>
          <p className="text-[#A7A9AD] text-xs md:text-sm leading-relaxed mb-4 font-light">
            Our spacious garden restaurant and beer terrace offer the perfect place for Bungoma to slow down. Settle into shaded seating, enjoy a meal under open skies, or simply do nothing at all.
          </p>
          <p className="text-[#A7A9AD] text-xs md:text-sm leading-relaxed mb-6 font-light">
            The garden hosts live Rhumba entertainment, EPL match days, weekend nyama choma, and private celebrations. Ample on-site parking is available for all guests.
          </p>

          <div className="flex flex-wrap items-center gap-4">
            <Link
              href="/whats-on"
              className="bg-[#D9823B] hover:bg-[#C5702A] text-[#1A1C22] font-bold text-xs uppercase tracking-widest px-7 py-3.5 rounded-full transition-all shadow-md"
            >
              See What's On
            </Link>
            <Link
              href="#booking"
              className="border border-white/10 hover:border-[#61656E] text-[#F5F5F0] hover:bg-[#30333B]/40 text-xs uppercase tracking-widest px-7 py-3.5 rounded-full transition-all"
            >
              Book a Private Event
            </Link>
          </div>
        </div>

        {/* Right Column: Bounded Height Image Box instead of aspect ratio container */}
        <div className="lg:col-span-6 w-full h-[40vh] lg:h-[55vh] relative rounded-3xl overflow-hidden border border-white/10 shadow-xl">
          <OptimizedPicture
            avifSrc="/images/garden/The Maritini.avif"
            webpSrc="/images/garden/The Maritini.webp"
            fallbackSrc="/images/garden/The Maritini.png"
            alt="Spacious open-air garden at Maritini Lounge"
            eager={false}
            className="w-full h-full object-cover"
          />
        </div>
      </div>
    </section>
  );
}