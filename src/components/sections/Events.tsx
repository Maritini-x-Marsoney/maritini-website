import Link from "next/link";
import { OptimizedPicture } from "@/components/ui/OptimizedMedia";

export default function Events() {
  const happenings = [
    {
      id: "brunch",
      subtitle: "EVERY SATURDAY & SUNDAY",
      title: "Family Brunch",
      description:
        "A relaxed spread of Kenyan and continental favourites — mandazi, eggs your way, fresh juice, pilau, and more. Kids eat free under 5.",
      time: "9 AM — 2 PM",
      action: "RESERVE A TABLE →",
    },
    {
      id: "nyama-choma",
      subtitle: "EVERY FRIDAY & SATURDAY",
      title: "Nyama Choma Weekend",
      description:
        "Our signature outdoor grill fires up every weekend. Fresh goat, chicken, and beef — served with kachumbari, ugali, and cold Tusker straight from the tap.",
      time: "5 PM — late",
      action: "JOIN THE GRILL →",
    },
    {
      id: "private-event",
      subtitle: "PRIVATE BOOKINGS WELCOME",
      title: "Special Occasions",
      description:
        "Birthday parties, private dinners, corporate evenings — our garden and bar can be reserved for your exclusive event. Talk to us and we will make it happen.",
      time: "By arrangement",
      action: "ENQUIRE NOW →",
    },
  ];

  return (
    <section id="events" className="bg-[#24272E] py-24 px-6 lg:px-12 border-b border-white/10 select-none">
      <div className="max-w-7xl mx-auto">
        {/* Center-aligned Section Heading */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-[10px] uppercase tracking-[0.25em] text-[#D9823B] font-medium block mb-2">
            WHAT'S ON
          </span>
          <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl text-[#F5F5F0] leading-tight">
            Weekend happenings <br />
            <span className="italic font-normal text-[#F5F5F0]">you won't want to miss.</span>
          </h2>
        </div>

        {/* 3-Column Card Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 sm:gap-12">
          {happenings.map((event, index) => {
            // Check if it's the middle card (index 1)
            const isMiddle = index === 1;

            return (
              <div key={event.id} className="flex flex-col text-left">
                {/* Dynamically inverted arched borders applied below */}
                <div 
                  className={`
                    relative aspect-[4/5] w-full overflow-hidden mb-6 border border-white/10 shadow-lg
                    ${isMiddle ? "rounded-b-[100px] rounded-t-2xl" : "rounded-t-[100px] rounded-b-2xl"}
                  `}
                >
                  <OptimizedPicture
                    avifSrc={`/images/events/${event.id}.avif`}
                    webpSrc={`/images/events/${event.id}.webp`}
                    fallbackSrc={`/images/events/${event.id}.jpg`}
                    alt={event.title}
                    eager={false}
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* Subtitle & Title */}
                <span className="text-[9px] uppercase tracking-[0.2em] text-[#D9823B] font-semibold mb-2 block">
                  {event.subtitle}
                </span>
                <h3 className="font-serif text-2xl text-[#F5F5F0] font-medium mb-3">
                  {event.title}
                </h3>

                {/* Description */}
                <p className="text-xs text-[#A7A9AD] leading-relaxed mb-6 font-sans font-light min-h-[60px]">
                  {event.description}
                </p>

                {/* Time & Action Footer */}
                <div className="border-t border-white/10 pt-4 mt-auto flex items-center justify-between">
                  <span className="text-[10px] uppercase tracking-wider text-[#A7A9AD]">
                    {event.time}
                  </span>
                  <Link
                    href="#booking"
                    className="text-[10px] uppercase tracking-widest text-[#D9823B] hover:text-[#F5F5F0] font-bold transition-colors"
                  >
                    {event.action}
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}