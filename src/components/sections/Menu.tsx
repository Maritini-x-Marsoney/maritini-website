"use client";

import { useState } from "react";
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
    <section id="menu" className="bg-[#0A0A0A] py-24 px-6 lg:px-12 border-b border-[#1A1A1A]">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        {/* Left Side Titles */}
        <div className="lg:col-span-5">
          <span className="text-[11px] uppercase tracking-[0.25em] text-[#D9823B] font-medium block mb-2">
            Eat & Drink
          </span>
          <h2 className="font-serif text-4xl md:text-6xl text-[#F5F5F0] leading-tight mb-4">
            Pick a favourite. <br />
            <span className="italic font-normal text-[#F5F5F0]">Stay for another.</span>
          </h2>
          <p className="text-[#A3A3A3] text-sm leading-relaxed mb-8">
            Authentic Kenyan plates, nyama choma, kuku kienyeji, pilau, pizza, signature cocktails, and fresh pours. Our kitchen keeps things generous and full of flavour.
          </p>
          <span className="text-[10px] uppercase tracking-[0.2em] text-[#D9823B] font-medium block">
            Kitchen Open Daily · 8 AM — 10 PM
          </span>
        </div>

        {/* Right Side Menu Card Container */}
        <div className="lg:col-span-7 bg-[#121212] border border-[#1A1A1A] rounded-3xl p-6 lg:p-10">
          <div className="flex gap-3 mb-8 overflow-x-auto pb-2">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id as any)}
                className={`text-[10px] uppercase tracking-widest px-5 py-2.5 rounded-full border transition-all whitespace-nowrap ${
                  activeCategory === cat.id
                    ? "bg-[#D9823B] text-[#0A0A0A] border-[#D9823B] font-bold"
                    : "border-[#262626] text-[#A3A3A3] hover:text-[#F5F5F0]"
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          <div className="space-y-6 divide-y divide-[#1A1A1A]">
            {items.map((item, idx) => (
              <div key={idx} className={`${idx !== 0 ? "pt-6" : ""} flex justify-between items-start gap-4`}>
                <div>
                  <h3 className="font-serif text-xl text-[#F5F5F0] mb-1">
                    {item.name}
                  </h3>
                  <p className="text-xs text-[#A3A3A3] font-sans">
                    {item.description}
                  </p>
                </div>
                <span className="font-serif text-[#D9823B] font-bold text-base whitespace-nowrap">
                  {item.price}
                </span>
              </div>
            ))}
          </div>

          <p className="text-[11px] italic font-serif text-[#A3A3A3] mt-8 pt-4 border-t border-[#1A1A1A]">
            Menu availability and prices may change with the season.
          </p>
        </div>
      </div>
    </section>
  );
}