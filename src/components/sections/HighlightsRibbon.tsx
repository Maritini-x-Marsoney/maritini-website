type Theme = "orange" | "cream" | "cocoa" | "charcoal";
type Shape = "arch" | "leaf" | "soft" | "sweep" | "leafAlt";

const items: { num: string; title: string; desc: string; icon: keyof typeof icons; theme: Theme; shape: Shape }[] = [
  { num: "01", title: "Live Rhumba", desc: "Every Friday & Saturday", icon: "music", theme: "orange", shape: "arch" },
  { num: "02", title: "Garden Restaurant", desc: "Terrace & ample parking", icon: "leaf", theme: "charcoal", shape: "leaf" },
  { num: "03", title: "Kenyan Kitchen", desc: "Local favourites & choma", icon: "flame", theme: "charcoal", shape: "soft" },
  { num: "04", title: "Live EPL", desc: "Big-screen match days", icon: "screen", theme: "cocoa", shape: "sweep" },
  { num: "05", title: "Open Mic", desc: "Acoustic music on Wednesdays", icon: "mic", theme: "cream", shape: "arch" },
  { num: "06", title: "Pack & Chill", desc: "Drive-ins on select days", icon: "car", theme: "charcoal", shape: "leafAlt" },
];

/* Card shapes: an architectural set that echoes the arches used elsewhere on the site */
const shapes: Record<Shape, string> = {
  arch: "rounded-t-[999px] rounded-b-[22px] items-center text-center pt-10",
  leaf: "rounded-tl-[56px] rounded-br-[56px] rounded-tr-[14px] rounded-bl-[14px]",
  soft: "rounded-[36px]",
  sweep: "rounded-tr-[64px] rounded-tl-[14px] rounded-b-[14px]",
  leafAlt: "rounded-tr-[56px] rounded-bl-[56px] rounded-tl-[14px] rounded-br-[14px]",
};

/* Colour themes drawn from the brand: orange, warm cream, emblem cocoa, charcoal */
const themes: Record<Theme, { card: string; icon: string; num: string; title: string; desc: string }> = {
  orange: {
    card: "bg-[#D9823B] shadow-[0_18px_36px_-22px_rgba(217,130,59,0.45)]",
    icon: "text-[#1A1C22]",
    num: "text-[#1A1C22]/60",
    title: "text-[#1A1C22]",
    desc: "text-[#1A1C22]/70",
  },
  cream: {
    card: "bg-[#F3ECE1] shadow-[0_20px_40px_-24px_rgba(243,236,225,0.35)]",
    icon: "text-[#B8692C]",
    num: "text-[#1A1C22]/45",
    title: "text-[#1A1C22]",
    desc: "text-[#4A4C52]",
  },
  cocoa: {
    card: "bg-gradient-to-br from-[#4A3426] to-[#2E2119] border border-[#D9823B]/20",
    icon: "text-[#E9A56A]",
    num: "text-[#E9C9A8]/60",
    title: "text-[#F5F5F0]",
    desc: "text-[#E9C9A8]/75",
  },
  charcoal: {
    card: "bg-[#30333B]/60 border border-white/10 group-hover:border-[#D9823B]/50",
    icon: "text-[#D9823B]",
    num: "text-[#A7A9AD]/70",
    title: "text-[#F5F5F0]",
    desc: "text-[#A7A9AD]",
  },
};

/* Thin line icons (Lucide, ISC licence) */
const icons = {
  music: (
    <>
      <path d="M9 18V5l12-2v13" />
      <circle cx="6" cy="18" r="3" />
      <circle cx="18" cy="16" r="3" />
    </>
  ),
  leaf: (
    <>
      <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z" />
      <path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12" />
    </>
  ),
  flame: (
    <path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z" />
  ),
  screen: (
    <>
      <rect x="2" y="7" width="20" height="15" rx="2" />
      <polyline points="17 2 12 7 7 2" />
    </>
  ),
  mic: (
    <>
      <path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z" />
      <path d="M19 10v2a7 7 0 0 1-14 0v-2" />
      <line x1="12" y1="19" x2="12" y2="22" />
    </>
  ),
  car: (
    <>
      <path d="M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2" />
      <circle cx="7" cy="17" r="2" />
      <path d="M9 17h6" />
      <circle cx="17" cy="17" r="2" />
    </>
  ),
};

export default function HighlightsRibbon() {
  return (
    <section className="bg-[#24272E] text-[#F5F5F0] w-full max-w-[1440px] mx-auto py-12 lg:py-16 px-6 lg:px-16 font-sans select-none">
      {/* Header: label — line — tagline (tagline drops below on phones) */}
      <div className="flex items-center gap-4">
        <h2 className="text-[11px] uppercase tracking-[0.2em] text-[#D9823B] font-medium whitespace-nowrap">
          Everything you need to unwind
        </h2>
        <span aria-hidden="true" className="hidden sm:block flex-1 h-px bg-white/10" />
        <span className="hidden sm:block text-[11px] italic font-serif text-[#A7A9AD] whitespace-nowrap">
          Stay · Sip · Eat · Relax
        </span>
      </div>
      <p className="sm:hidden mt-1 text-[13px] italic font-serif text-[#A7A9AD]">Stay · Sip · Eat · Relax</p>

      {/* Highlights: 2 columns on phones, 3 on tablets, one row on desktop */}
      <ul className="mt-8 lg:mt-10 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-4">
        {items.map((item) => {
          const t = themes[item.theme];
          const isArch = item.shape === "arch";
          return (
            <li key={item.num} className="group">
              <div
                className={`relative flex flex-col justify-between h-full min-h-[190px] sm:min-h-[210px] lg:min-h-[230px] p-5
                  transition-transform duration-500 ease-out group-hover:-translate-y-1.5
                  ${shapes[item.shape]} ${t.card}`}
              >
                {/* Icon + number */}
                <div className={`flex ${isArch ? "flex-col items-center gap-2" : "items-start justify-between"}`}>
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={1.4}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                    className={`w-7 h-7 ${t.icon} transition-transform duration-500 group-hover:-rotate-6`}
                  >
                    {icons[item.icon]}
                  </svg>
                  <span className={`font-mono text-[9px] uppercase tracking-[0.25em] ${t.num}`}>No. {item.num}</span>
                </div>

                {/* Title + description */}
                <div className={isArch ? "mt-4" : "mt-6"}>
                  <h3 className={`font-serif text-[18px] sm:text-[19px] lg:text-[17px] xl:text-[19px] leading-tight ${t.title}`}>
                    {item.title}
                  </h3>
                  <p className={`mt-1.5 text-[11px] sm:text-[12px] lg:text-[11px] xl:text-[12px] leading-snug ${t.desc}`}>
                    {item.desc}
                  </p>
                </div>
              </div>
            </li>
          );
        })}
      </ul>
    </section>
  );
}