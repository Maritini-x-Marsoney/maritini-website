"use client";

import { useState } from "react";
import Link from "next/link";
import { siteConfig } from "@/config/siteData";

export default function Menu() {
  const [activeCategory, setActiveCategory] = useState<"grill" | "favourites" | "drinks">("grill");

  const categories = [
    { id: "grill", label: "FROM THE GRILL" },
    { id: "favourites", label: "KITCHEN FAVOURITES" },
    { id: "drinks", label: "DRINKS & COCKTAILS" },
  ];

  const items = siteConfig.menu[activeCategory];

  return (
    <section id="menu" className="bg-[#1A1C22] py-24 px-6 lg:px-12 border-b border-white/10 select-none">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        {/* Left Side Titles */}
        <div className="lg:col-span-5 text-left">
          <span className="text-[11px] uppercase tracking-[0.25em] text-[#D9823B] font-medium block mb-2">
            Eat & Drink
          </span>
          <h2 className="font-serif text-4xl md:text-6xl text-[#F5F5F0] leading-tight mb-4">
            Pick a favourite. <br />
            <span className="italic font-normal text-[#F5F5F0]">Stay for another.</span>
          </h2>
          <p className="text-[#A7A9AD] text-sm leading-relaxed mb-8 font-light">
            Authentic Kenyan plates, nyama choma, kuku kienyeji, pilau, pizza, signature cocktails, and fresh pours. Our kitchen keeps things generous and full of flavour.
          </p>
          <span className="text-[10px] uppercase tracking-[0.2em] text-[#D9823B] font-medium block mb-8">
            Kitchen Open Daily · 8 AM — 10 PM
          </span>

          {/* Added Left Column CTA */}
          <div>
            <Link
              href="#booking"
              className="inline-flex items-center gap-2 border border-[#D9823B] text-[#D9823B] hover:bg-[#D9823B] hover:text-[#1A1C22] transition-all text-xs uppercase tracking-widest font-bold px-7 py-3.5 rounded-full"
            >
              Explore the Full Menu <span>→</span>
            </Link>
          </div>
        </div>

        {/* Right Side Menu Card Container */}
        <div className="lg:col-span-7 bg-[#30333B] bg-gradient-to-br from-[#30333B] via-[#24272E] to-[#1A1C22] border border-white/10 rounded-3xl p-6 lg:p-10 shadow-2xl">
          <div className="flex gap-3 mb-8 overflow-x-auto pb-2 scrollbar-none">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id as any)}
                className={`text-[10px] uppercase tracking-widest px-5 py-2.5 rounded-full border transition-all whitespace-nowrap ${
                  activeCategory === cat.id
                    ? "bg-[#D9823B] text-[#1A1C22] border-[#D9823B] font-bold"
                    : "border-[#61656E]/40 text-[#A7A9AD] hover:text-[#F5F5F0] hover:border-[#61656E]"
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          <div className="space-y-6 divide-y divide-white/10">
            {items.map((item, idx) => (
              <div key={idx} className={`${idx !== 0 ? "pt-6" : ""} flex justify-between items-start gap-4`}>
                <div className="text-left">
                  <h3 className="font-serif text-xl text-[#F5F5F0] mb-1">
                    {item.name}
                  </h3>
                  <p className="text-xs text-[#A7A9AD] font-sans font-light">
                    {item.description}
                  </p>
                </div>
                <span className="font-serif text-[#D9823B] font-bold text-base whitespace-nowrap">
                  {item.price}
                </span>
              </div>
            ))}
          </div>

          {/* Updated Footer Bar matching new design screenshot */}
          <div className="mt-8 pt-4 border-t border-white/10 flex items-center justify-between text-[11px]">
            <span className="italic font-serif text-[#A7A9AD]">
              A taste of the full selection
            </span>
            <Link
              href="#booking"
              className="text-[#D9823B] hover:text-[#F5F5F0] uppercase tracking-widest font-bold transition-colors flex items-center gap-1"
            >
              View Every Item <span>→</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}