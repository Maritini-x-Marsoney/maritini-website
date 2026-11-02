"use client";

import { useState } from "react";
import Link from "next/link";
import { siteConfig } from "@/config/siteData";
import { OptimizedPicture } from "@/components/ui/OptimizedMedia";

export default function Rooms() {
  const [activeTab, setActiveTab] = useState(0);
  const currentRoom = siteConfig.rooms[activeTab] || siteConfig.rooms[0];

  return (
    <section id="rooms" className="bg-[#0C0805] py-24 px-6 lg:px-16 border-b border-[#1A1A1A] select-none">
      <div className="max-w-7xl mx-auto text-left relative">
        
        {/* Header Content & Watermark Wrapper Row */}
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center mb-12 gap-8 relative min-h-[220px]">
          <div>
            <span className="text-[11px] uppercase tracking-[0.25em] text-[#D9823B] font-medium block mb-3">
              Accommodation
            </span>
            <h2 className="font-serif text-4xl md:text-6xl text-[#EBD9C3] leading-tight">
              Stay close. <br />
              <span className="italic font-normal text-[#EBD9C3]">Rest easy.</span>
            </h2>
            <p className="text-[#EBD9C3]/60 text-sm md:text-base mt-5 max-w-xl leading-relaxed font-light">
              Comfortable nearby lodging is available through Maritini Residency & Lounge. Choose from three room styles, all looked after with the same warm Maritini hospitality.
            </p>
          </div>

          {/* Absolute Branched Emblem Watermark Image Overlay */}
          <div className="absolute right-0 top-1/2 -translate-y-1/2 hidden lg:block w-[320px] h-[320px] pointer-events-none mix-blend-screen opacity-[0.22] transition-opacity duration-300">
            <OptimizedPicture
              avifSrc="/images/brand/emblem.avif"
              webpSrc="/images/brand/emblem.webp"
              fallbackSrc="/images/brand/emblem.png"
              alt="Maritini Emblem Watermark"
              eager={true}
              className="w-full h-full object-contain"
            />
          </div>
        </div>

        {/* Room Category Tabs */}
        <div className="flex border-b border-[#EBD9C3]/10 gap-8 mb-10 overflow-x-auto scrollbar-none">
          {siteConfig.rooms.map((room, idx) => (
            <button
              key={room.id}
              onClick={() => setActiveTab(idx)}
              className={`pb-4 text-xs uppercase tracking-widest font-bold transition-all relative whitespace-nowrap ${
                activeTab === idx
                  ? "text-[#D9823B] border-b-2 border-[#D9823B]"
                  : "text-[#EBD9C3]/40 hover:text-[#EBD9C3]"
              }`}
            >
              {room.name}
            </button>
          ))}
        </div>

        {/* Selected Room Showcase Card */}
        <div className="bg-[#140F0C]/40 border border-[#EBD9C3]/10 rounded-3xl overflow-hidden grid grid-cols-1 lg:grid-cols-12 gap-0 shadow-xl">
          
          {/* Optimized Picture Container */}
          <div className="lg:col-span-7 relative min-h-[350px] lg:min-h-[480px]">
            <OptimizedPicture
              avifSrc={`/images/rooms/${currentRoom.id}.avif`}
              webpSrc={`/images/rooms/${currentRoom.id}.webp`}
              fallbackSrc={`/images/rooms/${currentRoom.id}.jpg`}
              alt={currentRoom.name}
              eager={false}
              className="w-full h-full object-cover"
            />
          </div>

          {/* Details Column */}
          <div className="lg:col-span-5 p-8 lg:p-12 flex flex-col justify-between">
            <div>
              <h3 className="font-serif text-3xl md:text-4xl text-[#EBD9C3] mb-4">
                {currentRoom.name}
              </h3>
              <p className="text-[#EBD9C3]/60 text-sm leading-relaxed mb-8 font-light">
                {currentRoom.description}
              </p>

              <div className="grid grid-cols-3 gap-4 border-t border-[#EBD9C3]/10 pt-6 mb-8">
                <div>
                  <span className="text-[10px] uppercase tracking-wider text-[#EBD9C3]/40 block mb-1">
                    Capacity
                  </span>
                  <span className="text-sm font-serif text-[#EBD9C3]">
                    {currentRoom.capacity}
                  </span>
                </div>
                <div>
                  <span className="text-[10px] uppercase tracking-wider text-[#EBD9C3]/40 block mb-1">
                    Style
                  </span>
                  <span className="text-sm font-serif text-[#EBD9C3]">
                    {currentRoom.style}
                  </span>
                </div>
                <div>
                  <span className="text-[10px] uppercase tracking-wider text-[#EBD9C3]/40 block mb-1">
                    From
                  </span>
                  <span className="text-sm font-serif text-[#D9823B] font-bold">
                    {currentRoom.price}
                  </span>
                </div>
              </div>
            </div>

            <div>
              <Link
                href="#booking"
                className="inline-block border border-[#D9823B] text-[#D9823B] hover:bg-[#D9823B] hover:text-[#0A0A0A] transition-all text-xs uppercase tracking-widest font-bold px-8 py-3.5 rounded-full"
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
