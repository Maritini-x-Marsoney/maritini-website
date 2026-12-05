"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { OptimizedPicture } from "@/components/ui/OptimizedMedia";

/* ------------------------------------------------------------------
   POSTERS — the weekly updates.
   For now, add posters here (image goes in /public/images/posters/).
   Later, this list will come from the staff upload page instead,
   with exactly the same fields.
------------------------------------------------------------------- */
type Poster = {
  id: string;
  title: string; // used for alt text + caption
  image: string; // path or URL to the poster image
  endsOn: string; // "YYYY-MM-DD" — poster hides itself after this day
  label?: string; // optional, e.g. "This weekend", "Sat 13 Dec"
};

const POSTERS: Poster[] = [
  {
    id: "weekend-specials",
    title: "Weekend Specials",
    image: "/images/posters/weekend-specials.jpg",
    endsOn: "2026-12-07",
    label: "This weekend",
  },
];

const PHONE_DISPLAY = "0740 129 040";
const PHONE_TEL = "+254740129040";
const WHATSAPP_URL = "https://wa.me/254740129040";

function formatEndDate(dateStr: string) {
  return new Date(`${dateStr}T00:00:00`).toLocaleDateString("en-KE", {
    weekday: "short",
    day: "numeric",
    month: "short",
  });
}

export default function WhatsOnPage() {
  const [openPoster, setOpenPoster] = useState<Poster | null>(null);

  // Only show posters that haven't expired yet (still visible all day on endsOn)
  const currentPosters = useMemo(() => {
    const now = new Date();
    return POSTERS.filter((p) => new Date(`${p.endsOn}T23:59:59`) >= now);
  }, []);

  // Close the full-screen poster with Esc, and stop the page scrolling behind it
  useEffect(() => {
    if (!openPoster) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpenPoster(null);
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [openPoster]);

  // Section 1: Curated Spotlight Pillars (standing offers that don't change weekly)
  const spotlightHappenings = [
    {
      id: "brunch",
      subtitle: "EVERY SATURDAY & SUNDAY",
      title: "Family Brunch",
      description:
        "A relaxed spread of Kenyan and continental favourites - mbuzi, eggs your way, fresh juice, pilau, and more. Kids eat free under 5.",
      time: "9 AM - 2 PM",
      action: "RESERVE A TABLE →",
    },
    {
      id: "nyama-choma",
      subtitle: "EVERY FRIDAY & SATURDAY",
      title: "Nyama Choma Ranch",
      description:
        "Our signature outdoor grill fires up every weekend. Fresh goat, chicken, and beef — served with kachumbari, ugali, and cold Tusker straight from the tap.",
      time: "5 PM - late",
      action: "JOIN THE GRILL →",
    },
    {
      id: "private-event",
      subtitle: "PRIVATE BOOKINGS WELCOME",
      title: "Special Occasions",
      description:
        "Birthday parties, private dinners, corporate evenings; our garden and bar can be reserved for your exclusive event. Talk to us and we will make it happen.",
      time: "By arrangement",
      action: "ENQUIRE NOW →",
    },
  ];

  return (
    <div className="min-h-screen bg-[#1A1C22] text-[#F5F5F0]">
      <Navbar />

      {/* SECTION 1: Weekend Spotlight — first thing guests see (top padding clears the navbar) */}
      <section className="pt-32 lg:pt-40 pb-12 lg:pb-16 px-6 lg:px-16 max-w-7xl mx-auto text-left select-none">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <span className="text-[10px] uppercase tracking-[0.25em] text-[#D9823B] font-medium block mb-2">
            WHAT&apos;S ON · WEEKEND SPOTLIGHT
          </span>
          <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-[#F5F5F0] leading-tight">
            Weekend happenings <br />
            <span className="italic font-normal text-[#F5F5F0]">you won&apos;t want to miss.</span>
          </h1>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {spotlightHappenings.map((event, index) => {
            const isMiddle = index === 1;

            return (
              <div key={event.id} className="flex flex-col text-left bg-[#24272E]/50 border border-white/10 p-5 rounded-2xl">
                {/* Compact Arched Image Banner */}
                <div
                  className={`
                    relative aspect-[16/10] w-full overflow-hidden mb-4 border border-white/10 shadow-md bg-[#24272E]
                    ${isMiddle ? "rounded-b-[40px] rounded-t-xl" : "rounded-t-[40px] rounded-b-xl"}
                  `}
                >
                  <OptimizedPicture
                    avifSrc={`/images/events/${event.id}.avif`}
                    webpSrc={`/images/events/${event.id}.webp`}
                    fallbackSrc={`/images/events/${event.id}.jpg`}
                    alt={event.title}
                    eager={true}
                    className="w-full h-full object-cover"
                  />
                </div>

                <span className="text-[9px] uppercase tracking-[0.2em] text-[#D9823B] font-semibold mb-1 block">
                  {event.subtitle}
                </span>
                <h3 className="font-serif text-xl text-[#F5F5F0] font-medium mb-2">
                  {event.title}
                </h3>

                <p className="text-xs text-[#A7A9AD] leading-relaxed mb-4 font-sans font-light">
                  {event.description}
                </p>

                <div className="border-t border-white/10 pt-3 mt-auto flex items-center justify-between">
                  <span className="text-[10px] uppercase tracking-wider text-[#A7A9AD]">
                    {event.time}
                  </span>
                  <Link
                    href="/#booking"
                    className="text-[10px] uppercase tracking-widest text-[#D9823B] hover:text-[#F5F5F0] font-bold transition-colors"
                  >
                    {event.action}
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* SECTION 2: This Week — weekly posters */}
      <section id="this-week" className="py-16 lg:py-20 px-6 lg:px-16 max-w-7xl mx-auto text-left border-t border-white/10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div>
            <span className="text-[10px] uppercase tracking-[0.25em] text-[#D9823B] font-medium block mb-2">
              LATEST UPDATES
            </span>
            <h2 className="font-serif text-4xl sm:text-5xl text-[#F5F5F0]">
              This week <br />
              <span className="italic font-normal">at Maritini.</span>
            </h2>
          </div>

          <p className="text-[#A7A9AD] text-xs sm:text-sm max-w-md font-light leading-relaxed">
            Specials, live nights, guest artists and match days; fresh every week. Tap a poster to view it in full.
          </p>
        </div>

        {currentPosters.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 items-start">
            {currentPosters.map((poster) => (
              <div
                key={poster.id}
                className="bg-[#24272E] border border-white/10 rounded-3xl overflow-hidden flex flex-col group hover:border-[#D9823B]/40 transition-colors"
              >
                <button
                  type="button"
                  onClick={() => setOpenPoster(poster)}
                  className="relative block w-full overflow-hidden bg-[#1A1C22] cursor-zoom-in"
                  aria-label={`View ${poster.title} poster in full`}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={poster.image}
                    alt={`${poster.title} poster`}
                    loading="lazy"
                    className="w-full h-auto block group-hover:scale-[1.02] transition-transform duration-500"
                  />
                  {poster.label && (
                    <span className="absolute top-4 left-4 bg-[#1A1C22]/80 backdrop-blur-md border border-white/10 text-[#F5F5F0] text-[9px] uppercase tracking-widest px-3 py-1.5 rounded-full font-bold">
                      {poster.label}
                    </span>
                  )}
                </button>

                <div className="p-5 flex items-center justify-between gap-4">
                  <div>
                    <h3 className="font-serif text-lg text-[#F5F5F0] leading-snug">
                      {poster.title}
                    </h3>
                    <span className="text-[9px] uppercase tracking-wider text-[#A7A9AD]">
                      Until {formatEndDate(poster.endsOn)}
                    </span>
                  </div>
                  <a
                    href={WHATSAPP_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="shrink-0 text-[10px] uppercase tracking-widest text-[#D9823B] hover:text-[#F5F5F0] font-bold transition-colors"
                  >
                    WHATSAPP US →
                  </a>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="border border-dashed border-white/15 rounded-3xl py-16 px-6 text-center">
            <p className="font-serif text-2xl text-[#F5F5F0] mb-2">
              New updates are on the way.
            </p>
            <p className="text-xs sm:text-sm text-[#A7A9AD] font-light">
              Check back soon, or call us on{" "}
              <a href={`tel:${PHONE_TEL}`} className="text-[#D9823B] hover:text-[#F5F5F0] transition-colors">
                {PHONE_DISPLAY}
              </a>{" "}
              to hear what&apos;s happening this week.
            </p>
          </div>
        )}
      </section>

      {/* SECTION 3: Live Signature Banner */}
      <section className="bg-[#24272E] py-16 px-6 lg:px-16 border-y border-white/10">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-center text-left">
          <div className="lg:col-span-7">
            <span className="text-[10px] uppercase tracking-[0.25em] text-[#D9823B] font-medium block mb-3">
              THE WEEKEND SIGNATURE
            </span>
            <h2 className="font-serif text-4xl sm:text-6xl text-[#F5F5F0] leading-tight">
              The headquarters of <br />
              <span className="italic font-normal">live Rhumba in Bungoma.</span>
            </h2>
          </div>

          <div className="lg:col-span-5 flex flex-col justify-between">
            <p className="text-[#A7A9AD] text-sm leading-relaxed font-light mb-8">
              Friday and Saturday belong to Sound Afrique Band. Come early for dinner or happy hour, settle into the garden, and stay for a timeless grown-up evening.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link
                href="/#booking"
                className="bg-[#D9823B] hover:bg-[#C5702A] text-[#1A1C22] font-bold text-xs uppercase tracking-widest px-7 py-3.5 rounded-full transition-all"
              >
                RESERVE A TABLE
              </Link>
              <Link
                href="/#menu"
                className="border border-white/20 hover:border-[#D9823B] text-[#F5F5F0] font-bold text-xs uppercase tracking-widest px-7 py-3.5 rounded-full transition-all"
              >
                BROWSE THE MENU
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 4: Location & Global Footer Utility */}
      <Footer />

      {/* Full-screen poster viewer */}
      {openPoster && (
        <div
          className="fixed inset-0 z-[100] bg-black/90 backdrop-blur-sm flex items-center justify-center p-4 sm:p-8"
          onClick={() => setOpenPoster(null)}
          role="dialog"
          aria-modal="true"
          aria-label={`${openPoster.title} poster`}
        >
          <button
            type="button"
            onClick={() => setOpenPoster(null)}
            className="absolute top-4 right-4 sm:top-6 sm:right-6 text-[#F5F5F0] hover:text-[#D9823B] text-[11px] uppercase tracking-widest font-bold bg-[#1A1C22]/80 border border-white/10 rounded-full px-4 py-2 transition-colors"
          >
            CLOSE ✕
          </button>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={openPoster.image}
            alt={`${openPoster.title} poster`}
            onClick={(e) => e.stopPropagation()}
            className="max-h-[90vh] max-w-full w-auto h-auto rounded-2xl shadow-2xl"
          />
        </div>
      )}
    </div>
  );
}