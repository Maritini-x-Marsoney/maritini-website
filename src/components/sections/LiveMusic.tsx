import Link from "next/link";
import { OptimizedPicture } from "@/components/ui/OptimizedMedia";

export default function LiveMusic() {
  const pills = [
    "OPEN MIC · MON–THU",
    "LIVE RHUMBA · FRI–SAT",
    "EPL ON THE BIG SCREEN",
    "HAPPY HOUR · UNTIL 7 PM",
  ];

  return (
    <section className="bg-[#0A0A0A] py-16 px-6 lg:px-12 border-b border-[#1A1A1A]">
      <div className="max-w-7xl mx-auto">
        <div className="relative rounded-3xl overflow-hidden min-h-[500px] flex items-center p-8 sm:p-12 lg:p-16 border border-[#1A1A1A]">
          
          {/* Multi-Format Optimized Background Image */}
          <div className="absolute inset-0 z-0">
            <OptimizedPicture
              avifSrc="/images/livemusic/bg.avif"
              webpSrc="/images/livemusic/bg.webp"
              fallbackSrc="/images/livemusic/bg.jpg"
              alt="Live music at Maritini"
              eager={false}
              className="w-full h-full object-cover opacity-35"
            />
          </div>

          <div className="absolute inset-0 bg-gradient-to-r from-[#0A0A0A] via-[#0A0A0A]/80 to-transparent z-0" />

          {/* Content Overlays */}
          <div className="relative z-10 max-w-xl text-left">
            <span className="text-[11px] uppercase tracking-[0.25em] text-[#D9823B] font-medium block mb-3">
              Live at Maritini
            </span>
            <h2 className="font-serif text-4xl sm:text-6xl text-[#F5F5F0] leading-tight mb-6">
              Good food. <br />
              Cold drinks. <br />
              <span className="italic font-normal text-[#F5F5F0]">Live sound.</span>
            </h2>
            <p className="text-xs sm:text-sm text-[#A3A3A3] leading-relaxed mb-8 max-w-md">
              There is always something happening: open mic sessions Monday through Thursday, then live Rhumba every Friday and Saturday. Come early for happy hour and stay for the music.
            </p>

            {/* Event Pills */}
            <div className="flex flex-wrap gap-2.5 mb-8">
              {pills.map((pill, idx) => (
                <span
                  key={idx}
                  className="bg-[#121212]/80 border border-[#262626] text-[#F5F5F0] text-[10px] uppercase tracking-widest px-4 py-2 rounded-full font-medium"
                >
                  {pill}
                </span>
              ))}
            </div>

            <Link
              href="#booking"
              className="inline-block bg-[#D9823B] hover:bg-[#C5702A] text-[#0A0A0A] font-bold text-xs uppercase tracking-widest px-8 py-3.5 rounded-full transition-all"
            >
              Reserve a Table
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}