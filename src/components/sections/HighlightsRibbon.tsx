import { OptimizedPicture } from "../ui/OptimizedMedia";

const items = [
  { title: "Live Rhumba", desc: "Every Friday & Saturday" },
  { title: "Garden Restaurant", desc: "Terrace & ample parking" },
  { title: "Kenyan Kitchen", desc: "Local favourites & choma" },
  { title: "Live EPL", desc: "Big-screen match days" },
  { title: "Open Mic", desc: "Acoustic music on Wednesdays" },
  { title: "Pack & Chill", desc: "Drive-ins on select days" },
];

/* The Maritini emblem used as the separator between highlights */
function Emblem({ dark = false }: { dark?: boolean }) {
  return (
    <span
      aria-hidden="true"
      className={`inline-flex shrink-0 w-5 h-5 lg:w-7 lg:h-7 ${dark ? "brightness-0 opacity-60" : "brightness-125"}`}
    >
      <OptimizedPicture
        avifSrc="/images/brand/emblem.avif"
        webpSrc="/images/brand/emblem.webp"
        fallbackSrc="/images/brand/emblem.png"
        alt=""
        eager={false}
        className="w-full h-full object-contain"
      />
    </span>
  );
}

/* Endless scrolling row: the content is shown twice and slides by half its width, so it loops seamlessly */
function Marquee({
  children,
  seconds,
  reverse = false,
}: {
  children: React.ReactNode;
  seconds: number;
  reverse?: boolean;
}) {
  return (
    <div
      className="flex w-max motion-safe:animate-[marquee_60s_linear_infinite] group-hover:[animation-play-state:paused]"
      style={{ animationDuration: `${seconds}s`, animationDirection: reverse ? "reverse" : "normal" }}
    >
      <div className="flex shrink-0 items-center">{children}</div>
      <div className="flex shrink-0 items-center" aria-hidden="true">
        {children}
      </div>
    </div>
  );
}

export default function HighlightsRibbon() {
  // Repeat the list so each half of the marquee is wider than any screen
  const loop = [...items, ...items];

  return (
    <section className="group relative w-full overflow-hidden bg-[#24272E] text-[#F5F5F0] py-12 lg:py-16 select-none">
      {/* Header */}
      <div className="max-w-[1440px] mx-auto px-6 lg:px-16 flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-4">
        <h2 className="text-[11px] uppercase tracking-[0.2em] text-[#D9823B] font-medium whitespace-nowrap">
          Everything you need to unwind
        </h2>
        <span aria-hidden="true" className="hidden sm:block flex-1 h-px bg-white/10" />
        <span className="text-[13px] sm:text-[11px] italic font-serif text-[#A7A9AD] whitespace-nowrap">
          Stay · Sip · Eat · Relax
        </span>
      </div>

      {/* Readable list for screen readers and search engines (the ribbons below are decorative) */}
      <ul className="sr-only">
        {items.map((item) => (
          <li key={item.title}>
            {item.title}: {item.desc}
          </li>
        ))}
      </ul>

      {/* Crossing ribbons */}
      <div aria-hidden="true" className="relative mt-8 lg:mt-10 h-[150px] sm:h-[180px] lg:h-[230px]">
        {/* Back ribbon: dark, details, moving the other way */}
        <div className="absolute -left-[10%] -right-[10%] top-1/2 -translate-y-1/2 rotate-[4deg] lg:rotate-[2.5deg] bg-[#1A1C22] border-y border-white/10 py-3 lg:py-4">
          <Marquee seconds={70} reverse>
            {loop.map((item, i) => (
              <span key={i} className="flex items-center gap-4 pr-4 lg:gap-6 lg:pr-6">
                <span className="text-[11px] lg:text-[13px] uppercase tracking-[0.22em] text-[#A7A9AD] whitespace-nowrap">
                  <span className="text-[#F5F5F0]">{item.title}</span>
                  <span className="text-[#D9823B] mx-2">·</span>
                  {item.desc}
                </span>
                <span className="w-1.5 h-1.5 rounded-full bg-[#D9823B]/70 shrink-0" />
              </span>
            ))}
          </Marquee>
        </div>

        {/* Front ribbon: orange, big titles */}
        <div className="absolute -left-[10%] -right-[10%] top-1/2 -translate-y-1/2 -rotate-[3deg] lg:-rotate-[2deg] bg-[#D9823B] py-3 lg:py-5 shadow-[0_18px_40px_-12px_rgba(0,0,0,0.6)]">
          <Marquee seconds={55}>
            {loop.map((item, i) => (
              <span key={i} className="flex items-center gap-5 pr-5 lg:gap-8 lg:pr-8">
                <span
                  className={`font-serif text-[22px] sm:text-[28px] lg:text-[40px] leading-none text-[#1A1C22] whitespace-nowrap ${
                    i % 2 === 1 ? "italic" : ""
                  }`}
                >
                  {item.title}
                </span>
                <Emblem dark />
              </span>
            ))}
          </Marquee>
        </div>
      </div>
    </section>
  );
}