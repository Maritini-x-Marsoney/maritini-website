export default function HighlightsRibbon() {
  const items = [
    { num: "01", title: "Garden restaurant", desc: "Terrace & ample parking" },
    { num: "02", title: "Kenyan Kitchen", desc: "Local favourites & choma" },
    { num: "03", title: "Live Rhumba", desc: "Every Friday & Saturday" },
    { num: "04", title: "Open Mic", desc: "Acoustic Music on Wednesdays" },
    { num: "05", title: "Live EPL", desc: "Big-screen match days" },
    { num: "06", title: "Pack & Chill", desc: "DriveIns on Select days" },
  ];

  return (
    <section className="bg-[#24272E] text-[#F5F5F0] w-full max-w-[1440px] mx-auto lg:h-[280px] py-8 px-6 lg:px-16 flex flex-col justify-between overflow-hidden font-sans select-none">
      
      {/* Header Row with Connected Middle Line */}
      <div className="flex items-center justify-between w-full relative h-6 mb-4">
        {/* Subtle Horizontal Background Line using subtle border color */}
        <div className="absolute left-0 right-0 top-1/2 -translate-y-1/2 h-[1px] bg-white/10 z-0" />
        
        <span className="text-[11px] uppercase tracking-[0.2em] text-[#D9823B] font-medium bg-[#24272E] pr-4 z-10 whitespace-nowrap">
          Everything you need to unwind
        </span>
        <span className="text-[11px] italic font-serif text-[#A7A9AD] bg-[#24272E] pl-4 z-10 whitespace-nowrap">
          Stay · Sip · Eat · Relax
        </span>
      </div>

      {/* Ribbon Items Grid Container */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 lg:gap-3 mt-auto w-full h-full pb-2">
        {items.map((item) => (
          <div
            key={item.num}
            className="relative rounded-[50px] py-4 px-5 text-left flex items-center gap-3 w-full sm:w-[15.5%] min-w-[150px] lg:h-[110px]
              transition-all duration-300 ease-out border border-white/10 bg-[#30333B]/60 hover:bg-gradient-to-br hover:from-[#30333B] hover:to-[#61656E]/20
              hover:border-[#D9823B] hover:shadow-[0_0_15px_rgba(217,130,59,0.15)] group cursor-pointer active:scale-[0.98]"
          >
            {/* Left-aligned Circle Number Badge */}
            <div className="flex-shrink-0 w-8 h-8 rounded-full border border-white/10 flex items-center justify-center bg-[#1A1C22]/50 group-hover:border-[#D9823B]/40 transition-colors">
              <span className="text-[10px] text-[#D9823B] font-mono font-bold">
                {item.num}
              </span>
            </div>

            {/* Content Details Block */}
            <div className="flex flex-col min-w-0">
              <h3 className="font-serif text-[14px] text-[#F5F5F0] font-medium leading-tight truncate">
                {item.title}
              </h3>
              <p className="text-[10px] text-[#A7A9AD] mt-0.5 leading-tight font-light line-clamp-2 transition-colors group-hover:text-[#F5F5F0]/90">
                {item.desc}
              </p>
            </div>

            {/* Subtle top-right accent dot as seen in original design screenshots */}
            <div className="absolute top-3 right-5 w-1.5 h-1.5 rounded-full bg-[#D9823B]/60 group-hover:bg-[#D9823B]" />
          </div>
        ))}
      </div>
    </section>
  );
}