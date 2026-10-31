"use client";

import { useState } from "react";
import Link from "next/link";
import { siteConfig } from "@/config/siteData";
import { OptimizedPicture } from "@/components/ui/OptimizedMedia";

export default function Rooms() {
  const [activeTab, setActiveTab] = useState(0);
  const currentRoom = siteConfig.rooms[activeTab] || siteConfig.rooms[0];

  return (
    <section id="rooms" className="bg-[#0A0A0A] py-24 px-6 lg:px-12 border-b border-[#1A1A1A]">
      <div className="max-w-7xl mx-auto text-left">
        {/* Header */}
        <div className="mb-12">
          <span className="text-[11px] uppercase tracking-[0.25em] text-[#D9823B] font-medium block mb-2">
            Accommodation
          </span>
          <h2 className="font-serif text-4xl md:text-6xl text-[#F5F5F0] leading-tight">
            Stay close. <br />
            <span className="italic font-normal text-[#F5F5F0]">Rest easy.</span>
          </h2>
          <p className="text-[#A3A3A3] text-sm md:text-base mt-4 max-w-xl leading-relaxed">
            Comfortable nearby lodging is available through Maritini Residency & Lounge. Choose from three room styles, all looked after with the same warm Maritini hospitality.
          </p>
        </div>

        {/* Room Category Tabs */}
        <div className="flex border-b border-[#1A1A1A] gap-8 mb-10 overflow-x-auto">
          {siteConfig.rooms.map((room, idx) => (
            <button
              key={room.id}
              onClick={() => setActiveTab(idx)}
              className={`pb-4 text-xs uppercase tracking-widest font-bold transition-all relative whitespace-nowrap ${
                activeTab === idx
                  ? "text-[#D9823B] border-b-2 border-[#D9823B]"
                  : "text-[#A3A3A3] hover:text-[#F5F5F0]"
              }`}
            >
              {room.name}
            </button>
          ))}
        </div>

        {/* Selected Room Showcase Card */}
        <div className="bg-[#121212] border border-[#1A1A1A] rounded-3xl overflow-hidden grid grid-cols-1 lg:grid-cols-12 gap-0">
          
          {/* Optimized Picture Container */}
          <div className="lg:col-span-7 relative min-h-[350px] lg:min-h-[480px]">
            <OptimizedPicture
              avifSrc={`/images/rooms/${currentRoom.id}.avif`}
              webpSrc={`/images/rooms/${currentRoom.id}.webp`}
              fallbackSrc={`/images/rooms/${currentRoom.id}.jpg`}
              alt={currentRoom.name}
              eager={false} // Lazy loads below the fold
              className="w-full h-full object-cover"
            />
          </div>

          {/* Details Column */}
          <div className="lg:col-span-5 p-8 lg:p-12 flex flex-col justify-between">
            <div>
              <h3 className="font-serif text-3xl md:text-4xl text-[#F5F5F0] mb-4">
                {currentRoom.name}
              </h3>
              <p className="text-[#A3A3A3] text-sm leading-relaxed mb-8">
                {currentRoom.description}
              </p>

              <div className="grid grid-cols-3 gap-4 border-t border-[#1A1A1A] pt-6 mb-8">
                <div>
                  <span className="text-[10px] uppercase tracking-wider text-[#A3A3A3] block mb-1">
                    Capacity
                  </span>
                  <span className="text-sm font-serif text-[#F5F5F0]">
                    {currentRoom.capacity}
                  </span>
                </div>
                <div>
                  <span className="text-[10px] uppercase tracking-wider text-[#A3A3A3] block mb-1">
                    Style
                  </span>
                  <span className="text-sm font-serif text-[#F5F5F0]">
                    {currentRoom.style}
                  </span>
                </div>
                <div>
                  <span className="text-[10px] uppercase tracking-wider text-[#A3A3A3] block mb-1">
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