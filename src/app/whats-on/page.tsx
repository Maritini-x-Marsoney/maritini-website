"use client";

import { useState } from "react";
import Link from "next/link";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { OptimizedPicture } from "@/components/ui/OptimizedMedia";

export default function WhatsOnPage() {
  const [activeFilter, setActiveFilter] = useState("ALL");

  // Section 1: Curated Spotlight Pillars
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

  // Section 3: Filterable Categories & Events
  const categories = [
    { id: "ALL", label: "ALL" },
    { id: "LIVE RHUMBA", label: "LIVE RHUMBA" },
    { id: "FAMILY & SUNDAY", label: "FAMILY & SUNDAY" },
    { id: "WEEKLY SESSIONS", label: "WEEKLY SESSIONS" },
    { id: "SPORT & SPECIALS", label: "SPORT & SPECIALS" },
  ];

  const programEvents = [
    {
      id: "sound-afrique",
      topBadge: "RESIDENT BAND",
      category: "LIVE RHUMBA",
      title: "Sound Afrique Band Live",
      description:
        "Maritini's resident band brings timeless live Rhumba to the garden for Bungoma's signature grown-up weekend.",
      when: "Every Friday & Saturday",
      time: "Evening until late",
      image: "sound-afrique",
    },
    {
      id: "sunday-brunch",
      topBadge: "SUNDAY RITUAL",
      category: "FAMILY & SUNDAY",
      title: "Sunday Brunch & Family Time",
      description:
        "A relaxed family brunch with generous plates, garden seating, and selected family fun days throughout the season.",
      when: "Every Sunday",
      time: "9 AM — 2 PM",
      image: "brunch",
    },
    {
      id: "open-mic",
      topBadge: "MIDWEEK",
      category: "WEEKLY SESSIONS",
      title: "Open Mic Sessions",
      description:
        "Local voices, familiar faces, and an easy midweek atmosphere in the open-air garden.",
      when: "Monday — Thursday",
      time: "Evenings",
      image: "open-mic",
    },
    {
      id: "guest-rhumba",
      topBadge: "SPECIAL GUEST",
      category: "LIVE RHUMBA",
      title: "Guest Rhumba Nights",
      description:
        "Special appearances from invited Rhumba singers alongside the Sound Afrique Band.",
      when: "Selected dates",
      time: "Announced weekly",
      image: "guest-rhumba",
    },
    {
      id: "family-fun",
      topBadge: "SPECIAL SUNDAYS",
      category: "FAMILY & SUNDAY",
      title: "Family Fun Days",
      description:
        "Garden activities, family platters, and inflatable pools on specially announced family days.",
      when: "Selected Sundays",
      time: "Daytime",
      image: "family-fun",
    },
    {
      id: "epl-matchdays",
      topBadge: "LIVE MATCHES",
      category: "SPORT & SPECIALS",
      title: "Big-screen EPL",
      description:
        "The weekend's biggest fixtures on the big screen with full bar service and food from the kitchen.",
      when: "Live match days",
      time: "Kick-off times vary",
      image: "epl",
    },
  ];

  const filteredEvents =
    activeFilter === "ALL"
      ? programEvents
      : programEvents.filter((e) => e.category === activeFilter);

  return (
    <div className="min-h-screen bg-[#1A1C22] text-[#F5F5F0]">
      <Navbar />

      {/* Hero Banner: Full viewport height, reduced dark hue & no harsh border line */}
      <section className="relative min-h-[90vh] lg:min-h-screen w-full flex flex-col justify-center pt-28 pb-16 px-6 lg:px-16 overflow-hidden">
        {/* Background Visual */}
        <div className="absolute inset-0 z-0">
          <OptimizedPicture
            avifSrc="/images/livemusic/bg.avif"
            webpSrc="/images/livemusic/bgbg.webp"
            fallbackSrc="/images/events/livemusic/bg.jpg"
            alt="What's on at Maritini"
            eager={true}
            className="w-full h-full object-cover opacity-75 brightness-95 contrast-105"
          />
          {/* Natural Vignette for Contrast */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#1A1C22] via-[#1A1C22]/70 to-transparent z-10" />
          <div className="absolute inset-0 bg-gradient-to-b from-[#1A1C22]/40 via-transparent to-[#1A1C22] z-10" />
        </div>

        {/* Hero Content */}
        <div className="relative z-20 max-w-7xl mx-auto w-full text-left">
          <Link
            href="/"
            className="text-[11px] uppercase tracking-[0.25em] text-[#A7A9AD] hover:text-[#D9823B] transition-colors font-medium inline-block mb-8"
          >
            ← BACK TO THE LOUNGE
          </Link>

          <span className="text-[11px] uppercase tracking-[0.25em] text-[#D9823B] font-medium block mb-4">
            CURRENT HAPPENINGS · SOMETHING DIFFERENT
          </span>

          <h1 className="font-serif text-5xl sm:text-7xl lg:text-8xl text-[#F5F5F0] leading-tight mb-6 max-w-3xl">
            What's on <br />
            <span className="italic font-normal">at Maritini.</span>
          </h1>

          <p className="text-[#A7A9AD] text-sm sm:text-base md:text-lg max-w-2xl leading-relaxed font-light">
            Live Rhumba, familiar faces, family Sundays, match days, and special guests; planned with enough room to settle in and enjoy the evening.
          </p>
        </div>
      </section>

      {/* SECTION 1: The Curated Spotlight (Fits comfortably on a single screen view) */}
      <section className="py-12 lg:py-16 px-6 lg:px-16 max-w-7xl mx-auto text-left select-none border-t border-white/10">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <span className="text-[10px] uppercase tracking-[0.25em] text-[#D9823B] font-medium block mb-2">
            WEEKEND SPOTLIGHT
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-[#F5F5F0] leading-tight">
            Weekend happenings <br />
            <span className="italic font-normal text-[#F5F5F0]">you won't want to miss.</span>
          </h2>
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
                    eager={false}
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

      {/* SECTION 2: Live Signature Banner */}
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

      {/* SECTION 3: Filterable Programme Catalog */}
      <section className="py-20 px-6 lg:px-16 max-w-7xl mx-auto text-left">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div>
            <span className="text-[10px] uppercase tracking-[0.25em] text-[#D9823B] font-medium block mb-2">
              THE PROGRAMME
            </span>
            <h2 className="font-serif text-4xl sm:text-5xl text-[#F5F5F0]">
              Find your reason <br />
              <span className="italic font-normal">to come by.</span>
            </h2>
          </div>

          <p className="text-[#A7A9AD] text-xs sm:text-sm max-w-md font-light leading-relaxed">
            Sound Afrique Band is at the heart of our weekends, with guest singers and themed days added throughout the season. Follow our current programme here.
          </p>
        </div>

        {/* Filter Pills */}
        <div className="flex flex-wrap gap-3 mb-12 border-b border-white/10 pb-6">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveFilter(cat.id)}
              className={`text-[10px] uppercase tracking-widest px-5 py-2.5 rounded-full font-semibold transition-all ${
                activeFilter === cat.id
                  ? "bg-[#D9823B] text-[#1A1C22]"
                  : "bg-[#24272E] text-[#A7A9AD] hover:text-[#F5F5F0] border border-white/5"
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Event Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredEvents.map((item) => (
            <div
              key={item.id}
              className="bg-[#24272E] border border-white/10 rounded-3xl overflow-hidden flex flex-col justify-between group hover:border-[#D9823B]/40 transition-colors"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#1A1C22]">
                <OptimizedPicture
                  avifSrc={`/images/events/${item.image}.avif`}
                  webpSrc={`/images/events/${item.image}.webp`}
                  fallbackSrc={`/images/events/${item.image}.jpg`}
                  alt={item.title}
                  eager={false}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                {item.topBadge && (
                  <span className="absolute top-4 left-4 bg-[#1A1C22]/80 backdrop-blur-md border border-white/10 text-[#F5F5F0] text-[9px] uppercase tracking-widest px-3 py-1.5 rounded-full font-bold">
                    {item.topBadge}
                  </span>
                )}
              </div>

              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <span className="text-[9px] uppercase tracking-[0.2em] text-[#D9823B] font-bold block mb-2">
                    {item.category}
                  </span>
                  <h3 className="font-serif text-2xl text-[#F5F5F0] mb-3">
                    {item.title}
                  </h3>
                  <p className="text-xs text-[#A7A9AD] leading-relaxed font-light mb-6">
                    {item.description}
                  </p>
                </div>

                <div className="border-t border-white/10 pt-4 grid grid-cols-2 gap-4 text-left">
                  <div>
                    <span className="text-[9px] uppercase tracking-wider text-[#A7A9AD] block mb-1">
                      WHEN
                    </span>
                    <p className="text-xs text-[#F5F5F0] font-medium">
                      {item.when}
                    </p>
                  </div>
                  <div>
                    <span className="text-[9px] uppercase tracking-wider text-[#A7A9AD] block mb-1">
                      TIME
                    </span>
                    <p className="text-xs text-[#F5F5F0] font-medium">
                      {item.time}
                    </p>
                  </div>
                </div>

                <Link
                  href="/#booking"
                  className="mt-6 text-[10px] uppercase tracking-widest text-[#D9823B] hover:text-[#F5F5F0] font-bold transition-colors block text-left"
                >
                  RESERVE A TABLE →
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* SECTION 4: Location & Global Footer Utility */}
      <Footer />
    </div>
  );
}