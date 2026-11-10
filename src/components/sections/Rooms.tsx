"use client";

import { useState } from "react";
import Link from "next/link";
import { OptimizedPicture } from "@/components/ui/OptimizedMedia";

export default function Rooms() {
  const [activeTab, setActiveTab] = useState(0);

  // Standardized asset base names (executive1, executive2, executive3)
  const roomViews = [
    { id: "executive1", label: "ROOM VIEW 01" },
    { id: "executive2", label: "ROOM VIEW 02" },
    { id: "executive3", label: "ROOM VIEW 03" },
  ];

  const rates = [
    { type: "SINGLE", plan: "Bed only", price: "KSh 2,000" },
    { type: "SINGLE", plan: "Bed & Breakfast", price: "KSh 2,500" },
    { type: "DOUBLE", plan: "Bed only", price: "KSh 2,500" },
    { type: "DOUBLE", plan: "Bed & Breakfast", price: "KSh 3,000" },
  ];

  const currentView = roomViews[activeTab] || roomViews[0];

  return (
    <section id="rooms" className="bg-[#1A1C22] py-24 px-6 lg:px-16 border-b border-white/10 select-none">
      <div className="max-w-7xl mx-auto text-left relative">
        
        {/* Header Content & Watermark Wrapper Row */}
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center mb-12 gap-8 relative min-h-[220px]">
          <div>
            <span className="text-[11px] uppercase tracking-[0.25em] text-[#D9823B] font-medium block mb-3">
              Accommodation
            </span>
            <h2 className="font-serif text-4xl md:text-6xl text-[#F5F5F0] leading-tight">
              Executive comfort. <br />
              <span className="italic font-normal text-[#F5F5F0]">Made uncomplicated.</span>
            </h2>
            <p className="text-[#A7A9AD] text-sm md:text-base mt-5 max-w-xl leading-relaxed font-light">
              Our executive rooms offer a calm, comfortable stay for one or two guests. Whether you choose bed only or wake up to breakfast, our exceptional rooms and warm Maritini welcome remain the same.
            </p>
          </div>

          {/* Absolute Emblem Image Display (Original Colors & Opacity) */}
          <div className="absolute right-0 top-1/2 -translate-y-1/2 hidden lg:block w-[320px] h-[320px] pointer-events-none transition-opacity duration-300">
            <OptimizedPicture
              avifSrc="/images/brand/emblem.avif"
              webpSrc="/images/brand/emblem.webp"
              fallbackSrc="/images/brand/emblem.png"
              alt="Maritini Emblem"
              eager={true}
              className="w-full h-full object-contain"
            />
          </div>
        </div>

        {/* Room View Category Tabs */}
        <div className="flex border-b border-white/10 gap-8 mb-10 overflow-x-auto scrollbar-none relative z-10 touch-manipulation">
          {roomViews.map((tab, idx) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(idx)}
              onTouchStart={() => setActiveTab(idx)}
              className={`pb-4 text-xs uppercase tracking-widest font-bold transition-all relative whitespace-nowrap cursor-pointer min-h-[44px] ${
                activeTab === idx
                  ? "text-[#D9823B] border-b-2 border-[#D9823B]"
                  : "text-[#A7A9AD]/70 hover:text-[#F5F5F0]"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Selected Room Showcase Card */}
        <div className="bg-[#30333B]/80 bg-gradient-to-br from-[#30333B] via-[#24272E] to-[#1A1C22] border border-white/10 rounded-3xl overflow-hidden grid grid-cols-1 lg:grid-cols-12 gap-0 shadow-2xl">
          
          {/* Multi-Format Optimized Picture Container */}
          <div className="lg:col-span-7 relative min-h-[350px] lg:min-h-[480px]">
            <OptimizedPicture
              key={currentView.id} // Re-renders cleanly on tab change
              avifSrc={`/images/rooms/${currentView.id}.avif`}
              webpSrc={`/images/rooms/${currentView.id}.webp`}
              fallbackSrc={`/images/rooms/${currentView.id}.png`}
              alt={`Executive Room ${currentView.label}`}
              eager={false}
              className="w-full h-full object-cover"
            />
          </div>

          {/* Rates Column */}
          <div className="lg:col-span-5 p-8 lg:p-12 flex flex-col justify-between">
            <div>
              <span className="text-[10px] uppercase tracking-[0.25em] text-[#D9823B] font-medium block mb-2">
                STAY RATES
              </span>
              <h3 className="font-serif text-3xl md:text-4xl text-[#F5F5F0] mb-3">
                Executive Room
              </h3>
              <p className="text-[#A7A9AD] text-xs leading-relaxed mb-8 font-light">
                A thoughtfully curated private room with all the essentials for a restful 24-hour stay in Bungoma.
              </p>

              {/* Nightly Rates Table */}
              <div className="divide-y divide-white/10 border-y border-white/10 mb-8">
                {rates.map((rate, idx) => (
                  <div key={idx} className="py-3 flex items-center justify-between text-xs">
                    <span className="font-bold text-[#F5F5F0] tracking-wider w-24">
                      {rate.type}
                    </span>
                    <span className="text-[#A7A9AD] font-light flex-1 text-left">
                      {rate.plan}
                    </span>
                    <span className="font-serif text-[#D9823B] font-bold text-sm whitespace-nowrap">
                      {rate.price}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <Link
                href="#booking"
                className="inline-block border border-[#D9823B] text-[#D9823B] hover:bg-[#D9823B] hover:text-[#1A1C22] transition-all text-xs uppercase tracking-widest font-bold px-8 py-3.5 rounded-full"
              >
                Book This Room
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}