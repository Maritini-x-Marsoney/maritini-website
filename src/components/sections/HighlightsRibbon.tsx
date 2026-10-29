export default function HighlightsRibbon() {
  const items = [
    { num: "01", title: "Open-air Garden", desc: "Terrace & ample parking" },
    { num: "02", title: "Kenyan Kitchen", desc: "Local favourites & choma" },
    { num: "03", title: "Live Rhumba", desc: "Every Friday & Saturday" },
    { num: "04", title: "Open Mic", desc: "Monday through Thursday" },
    { num: "05", title: "Live EPL", desc: "Big-screen match days" },
    { num: "06", title: "Happy Hour", desc: "Daily until 7 PM" },
  ];

  return (
    <section className="bg-[#0A0A0A] border-y border-[#1A1A1A] py-12 px-6 lg:px-12">
      <div className="max-w-7xl mx-auto">
        <div className="flex justify-between items-center mb-6">
          <span className="text-[11px] uppercase tracking-[0.25em] text-[#D9823B] font-medium">
            Everything you need to unwind
          </span>
          <span className="text-[11px] italic font-serif text-[#A3A3A3]">
            Stay · Sip · Eat · Relax
          </span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          {items.map((item) => (
            <div
              key={item.num}
              className="bg-[#121212] border border-[#1A1A1A] rounded-2xl p-4 hover:border-[#D9823B]/50 transition-colors"
            >
              <span className="text-xs text-[#D9823B] font-mono block mb-2 font-medium">
                {item.num}
              </span>
              <h3 className="font-serif text-lg text-[#F5F5F0] font-medium leading-snug">
                {item.title}
              </h3>
              <p className="text-xs text-[#A3A3A3] mt-1 font-sans">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}