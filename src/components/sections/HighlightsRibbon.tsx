export default function HighlightsRibbon() {
  const items = [
    { num: "01", title: "Live Rhumba", desc: "Every Friday & Saturday" },
    { num: "02", title: "Garden restaurant", desc: "Terrace & ample parking" },
    { num: "03", title: "Kenyan Kitchen", desc: "Local favourites & choma" },
    { num: "04", title: "Live EPL", desc: "Big-screen match days" },
    { num: "05", title: "Open Mic", desc: "Acoustic music on Wednesdays" },
    { num: "06", title: "Pack & Chill", desc: "Drive-ins on select days" },
  ];

  return (
    <section className="bg-[#24272E] text-[#F5F5F0] w-full max-w-[1440px] mx-auto py-10 lg:py-14 px-6 lg:px-16 font-sans select-none">
      {/* Header: label — line — tagline (tagline drops below on phones) */}
      <div className="flex items-center gap-4">
        <span className="text-[11px] uppercase tracking-[0.2em] text-[#D9823B] font-medium whitespace-nowrap">
          Everything you need to unwind
        </span>
        <span aria-hidden="true" className="hidden sm:block flex-1 h-px bg-white/10" />
        <span className="hidden sm:block text-[11px] italic font-serif text-[#A7A9AD] whitespace-nowrap">
          Stay · Sip · Eat · Relax
        </span>
      </div>
      <p className="sm:hidden mt-1 text-[13px] italic font-serif text-[#A7A9AD]">
        Stay · Sip · Eat · Relax
      </p>

      {/* Highlights: 2 columns on phones, 3 on tablets, one row of pills on desktop */}
      <ul className="mt-6 lg:mt-8 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
        {items.map((item) => (
          <li
            key={item.num}
            className="group flex flex-col gap-3 lg:flex-row lg:items-center
              rounded-[28px] lg:rounded-[50px] p-4 sm:p-5 lg:py-6 lg:px-5
              border border-white/10 bg-[#30333B]/60
              transition-all duration-300 ease-out
              hover:bg-gradient-to-br hover:from-[#30333B] hover:to-[#61656E]/20
              hover:border-[#D9823B] hover:shadow-[0_0_15px_rgba(217,130,59,0.15)]"
          >
            {/* Number badge */}
            <div className="flex-shrink-0 w-8 h-8 rounded-full border border-white/10 flex items-center justify-center bg-[#1A1C22]/50 group-hover:border-[#D9823B]/40 transition-colors">
              <span className="text-[10px] text-[#D9823B] font-mono font-bold">{item.num}</span>
            </div>

            {/* Title + description (wraps instead of being cut off) */}
            <div className="min-w-0">
              <h3 className="font-serif text-[15px] lg:text-[14px] xl:text-[15px] text-[#F5F5F0] font-medium leading-snug">
                {item.title}
              </h3>
              <p className="text-[11px] lg:text-[10px] xl:text-[11px] text-[#A7A9AD] mt-1 leading-snug font-light transition-colors group-hover:text-[#F5F5F0]/90">
                {item.desc}
              </p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}