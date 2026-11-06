import { OptimizedPicture } from "@/components/ui/OptimizedMedia";

export default function Bar() {
  const barOfferings = [
    { title: "Tusker & local beers", detail: "Always cold" },
    { title: "Cocktails & mocktails", detail: "Ask the barman" },
    { title: "Spirits & whisky", detail: "Full selection" },
    { title: "Daily happy hour", detail: "Until 7 PM" },
    { title: "Fresh juice & sodas", detail: "Daily" },
    { title: "Beer, chaser & choma deals", detail: "Selected offers" },
  ];

  return (
    <section id="bar" className="bg-[#24272E] py-24 px-6 lg:px-12 border-b border-white/10 select-none">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Left Visual Banner */}
        <div className="lg:col-span-6 relative aspect-[4/5] rounded-3xl overflow-hidden border border-white/10 shadow-xl">
          <OptimizedPicture
            avifSrc="/images/bar/bar.avif"
            webpSrc="/images/bar/bar.webp"
            fallbackSrc="/images/bar/bar.png"
            alt="Cold drinks at Maritini Lounge Bar"
            eager={false}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#1A1C22]/90 via-transparent to-transparent pointer-events-none" />
          <p className="absolute bottom-6 left-6 font-serif italic text-lg text-[#F5F5F0]">
            "Cold drinks. Good vibes."
          </p>
        </div>

        {/* Right Details */}
        <div className="lg:col-span-6 text-left">
          <span className="text-[11px] uppercase tracking-[0.25em] text-[#D9823B] font-medium block mb-2">
            The Bar
          </span>
          <h2 className="font-serif text-4xl md:text-6xl text-[#F5F5F0] leading-tight mb-4">
            Drinks, music, <br />
            <span className="italic font-normal text-[#F5F5F0]">and good company.</span>
          </h2>
          <p className="text-[#A7A9AD] text-sm md:text-base leading-relaxed mb-8 font-light">
            The Maritini Lounge bar is the heartbeat of the property. Come for a cold Tusker, a signature cocktail at sunset, or daily happy hour deals before 7 PM.
          </p>

          <div className="divide-y divide-white/10 border-y border-white/10 mb-8">
            {barOfferings.map((item, idx) => (
              <div key={idx} className="py-4 flex justify-between items-center">
                <span className="text-sm font-sans text-[#F5F5F0]">
                  <span className="text-[#D9823B] mr-2">•</span>{item.title}
                </span>
                <span className="text-xs text-[#A7A9AD] font-serif italic">
                  {item.detail}
                </span>
              </div>
            ))}
          </div>

          <span className="text-[10px] uppercase tracking-[0.2em] text-[#D9823B] font-medium">
            Open Daily · Noon — Late
          </span>
        </div>
      </div>
    </section>
  );
}