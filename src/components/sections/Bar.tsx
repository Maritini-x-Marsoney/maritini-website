import Link from "next/link";
import { OptimizedPicture } from "@/components/ui/OptimizedMedia";

export default function Bar() {
  const barOfferings = [
    { title: "Tusker & local beers", detail: "From KSh 300" },
    { title: "House cocktails", detail: "From KSh 300" },
    { title: "Whisky, gin & cognac", detail: "100+ labels" },
    { title: "Wines & bubbly", detail: "From KSh 1,500" },
    { title: "Mocktails & fresh juice", detail: "From KSh 200" },
    { title: "Daily happy hour", detail: "Until 7 PM" },
  ];

  return (
    <section id="bar" className="bg-[#24272E] py-12 px-6 lg:px-12 border-b border-white/10 select-none">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">

        {/* Left Visual Banner - Changed to aspect-3/2 for a shorter layout footprint */}
        <div className="lg:col-span-6 relative aspect-[3/2] w-full rounded-3xl overflow-hidden border border-white/10 shadow-xl">
          <OptimizedPicture
            avifSrc="/images/bar/bar.avif"
            webpSrc="/images/bar/bar.webp"
            fallbackSrc="/images/bar/bar.png"
            alt="Cold drinks at Maritini Lounge Bar"
            eager={false}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#1A1C22]/90 via-transparent to-transparent pointer-events-none" />
          <p className="absolute bottom-4 left-6 font-serif italic text-base md:text-lg text-[#F5F5F0]">
            "Cold drinks. Good vibes."
          </p>
        </div>

        {/* Right Details */}
        <div className="lg:col-span-6 text-left">
          <span className="text-[11px] uppercase tracking-[0.25em] text-[#D9823B] font-medium block mb-2">
            The Bar
          </span>
          <h2 className="font-serif text-3xl md:text-5xl text-[#F5F5F0] leading-tight mb-3">
            Drinks, music, <br />
            <span className="italic font-normal text-[#F5F5F0]">and good company.</span>
          </h2>
          <p className="text-[#A7A9AD] text-xs md:text-sm leading-relaxed mb-6 font-light max-w-xl">
            The Maritini Lounge bar is the heartbeat of the property. Join us for a cold Tusker, a signature cocktail at sunset, or our exclusive happy hour deals before 7 PM.
          </p>

          {/* 2-Column Menu Layout - Drastically halves vertical space used */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 border-t border-white/10 pt-2 mb-6">
            {barOfferings.map((item, idx) => (
              <Link
                key={idx}
                href="/menu?section=drinks"
                className="py-3 flex justify-between items-center border-b border-white/10 group transition-colors"
              >
                <span className="text-xs md:text-sm font-sans text-[#F5F5F0] group-hover:text-[#D9823B] transition-colors">
                  {item.title}
                </span>
                <span className="text-[11px] text-[#A7A9AD] font-serif italic group-hover:text-[#F5F5F0] transition-colors pl-2">
                  {item.detail}
                </span>
              </Link>
            ))}
          </div>

          {/* Opening hours + link to the full drinks menu */}
          <div className="flex flex-wrap items-center justify-between gap-6">
            <span className="text-[10px] uppercase tracking-[0.2em] text-[#D9823B] font-medium block">
              Open Daily · Noon - Late
            </span>
            <Link
              href="/menu?section=drinks"
              className="inline-flex items-center gap-2 border border-[#D9823B] text-[#D9823B] hover:bg-[#D9823B] hover:text-[#1A1C22] transition-all text-xs uppercase tracking-widest font-bold px-7 py-3.5 rounded-full"
            >
              See the Drinks Menu <span>→</span>
            </Link>
          </div>
        </div>

      </div>
    </section>
  );
}