import Image from "next/image";

export default function Instagram() {
  const posts = [
    {
      caption: "Slow weekend mornings, the Maritini way.",
      image: "/images/instagram/post-1.jpg",
    },
    {
      caption: "Sunset pours and good company.",
      image: "/images/instagram/post-2.jpg",
    },
    {
      caption: "Live in the garden. See you this weekend.",
      image: "/images/instagram/post-3.jpg",
    },
    {
      caption: "Your favourite place in Bungoma.",
      image: "/images/instagram/post-4.jpg",
    },
  ];

  return (
    <section className="bg-[#24272E] py-12 md:py-16 px-6 lg:px-12 border-b border-white/10 select-none">
      <div className="max-w-7xl mx-auto text-left">
        <div className="flex flex-col sm:flex-row justify-between sm:items-end mb-6 gap-4">
          <div>
            <span className="text-[11px] uppercase tracking-[0.25em] text-[#D9823B] font-medium block mb-1">
              From Our Instagram & Facebook
            </span>
            <h2 className="font-serif text-3xl md:text-5xl text-[#F5F5F0] leading-tight">
              See what's{" "}
              <span className="italic font-normal text-[#F5F5F0]">happening lately.</span>
            </h2>
          </div>

          <a
            href="https://www.instagram.com/maritini_lounge/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs uppercase tracking-widest text-[#D9823B] hover:text-[#F5F5F0] font-bold transition-colors self-start sm:self-auto"
          >
            Follow @themaritinilounge ↗
          </a>
        </div>

        {/* Horizontal Posts Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {posts.map((post, idx) => (
            <a
              key={idx}
              href="https://www.instagram.com/maritini_lounge/"
              target="_blank"
              rel="noopener noreferrer"
              className="group bg-[#30333B] border border-white/10 rounded-2xl overflow-hidden block relative aspect-[4/3] shadow-xl"
            >
              <Image
                src={post.image}
                alt={post.caption}
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-500"
              />
              {/* Gradient Overlay using Deep Canvas #1A1C22 */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#1A1C22]/95 via-transparent to-transparent" />
              <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between">
                <p className="font-serif italic text-xs text-[#F5F5F0] leading-snug max-w-[80%] line-clamp-2">
                  "{post.caption}"
                </p>
                <div className="w-7 h-7 rounded-full bg-[#D9823B] text-[#1A1C22] flex items-center justify-center text-xs font-bold shrink-0 ml-2 shadow-md">
                  ↗
                </div>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}