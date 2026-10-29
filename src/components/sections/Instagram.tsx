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
    <section className="bg-[#0A0A0A] py-24 px-6 lg:px-12 border-b border-[#1A1A1A]">
      <div className="max-w-7xl mx-auto text-left">
        <div className="flex justify-between items-end mb-10">
          <div>
            <span className="text-[11px] uppercase tracking-[0.25em] text-[#D9823B] font-medium block mb-2">
              From Our Instagram
            </span>
            <h2 className="font-serif text-4xl md:text-6xl text-[#F5F5F0] leading-tight">
              See what's <br />
              <span className="italic font-normal text-[#F5F5F0]">happening lately.</span>
            </h2>
          </div>

          <a
            href="https://instagram.com/themaritinilounge"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-block text-xs uppercase tracking-widest text-[#D9823B] hover:text-[#F5F5F0] font-bold transition-colors"
          >
            Follow @themaritinilounge ↗
          </a>
        </div>

        {/* Horizontal Posts Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {posts.map((post, idx) => (
            <a
              key={idx}
              href="https://instagram.com/themaritinilounge"
              target="_blank"
              rel="noopener noreferrer"
              className="group bg-[#121212] border border-[#1A1A1A] rounded-3xl overflow-hidden block relative aspect-[4/5]"
            >
              <Image
                src={post.image}
                alt={post.caption}
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A]/90 via-transparent to-transparent" />
              <div className="absolute bottom-6 left-6 right-6 flex items-end justify-between">
                <p className="font-serif italic text-sm text-[#F5F5F0] leading-snug">
                  "{post.caption}"
                </p>
                <div className="w-8 h-8 rounded-full bg-[#D9823B] text-[#0A0A0A] flex items-center justify-center text-xs font-bold shrink-0 ml-2">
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