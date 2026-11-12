"use client";

import { useState } from "react";
import { siteConfig } from "@/config/siteData";
import Link from "next/link";

export default function Booking() {
  const [activeTab, setActiveTab] = useState<"table" | "room" | "event">("table");
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    checkIn: "",
    checkOut: "",
    arrivalTime: "12:30",
    eventSlot: "Afternoon Block (12:00 PM – 5:00 PM)",
    eventType: "Birthday Party",
    seatingPreference: "Garden restaurant",
    guests: "2 guests",
    roomType: "Standard Room - KSh 3,500",
    specialRequests: "",
  });

  const todayDate = new Date().toISOString().split("T")[0];

  const getPlaceholder = () => {
    switch (activeTab) {
      case "table":
        return "Dietary requirements, birthday arrangements, high-chairs...";
      case "room":
        return "Late check-in, twin bed preferences, extra towels, airport pickup...";
      case "event":
        return "Catering setups, PA system/DJ parameters, custom decorations...";
      default:
        return "Anything else we should know...";
    }
  };

  const handleWhatsAppSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const typeLabel =
      activeTab === "table"
        ? "🍽️ TABLE / BRUNCH RESERVATION"
        : activeTab === "room"
        ? "🏨 ROOM BOOKING"
        : "🎉 PRIVATE EVENT ENQUIRY";

    let messageDetails = `👤 *FULL NAME:* ${formData.name}%0A📞 *PHONE NUMBER:* ${formData.phone}`;

    if (formData.email) {
      messageDetails += `%0A✉️ *EMAIL:* ${formData.email}`;
    }

    if (activeTab === "table") {
      messageDetails += `%0A📅 *RESERVATION DATE:* ${formData.checkIn}`;
      messageDetails += `%0A⏰ *ARRIVALS TIME:* ${formData.arrivalTime}`;
      messageDetails += `%0A🪑 *SEATING PREFERENCE:* ${formData.seatingPreference}`;
      messageDetails += `%0A👥 *GUESTS:* ${formData.guests}`;
    } else if (activeTab === "room") {
      messageDetails += `%0A📅 *CHECK-IN DATE:* ${formData.checkIn}`;
      messageDetails += `%0A🏁 *CHECK-OUT DATE:* ${formData.checkOut || "N/A"}`;
      messageDetails += `%0A🛏️ *ROOM TYPE:* ${formData.roomType}`;
      messageDetails += `%0A👥 *GUESTS:* ${formData.guests}`;
    } else {
      messageDetails += `%0A📅 *EVENT DATE:* ${formData.checkIn}`;
      messageDetails += `%0A⏳ *RENTAL SLOT:* ${formData.eventSlot}`;
      messageDetails += `%0A🎈 *EVENT TYPE:* ${formData.eventType}`;
      messageDetails += `%0A👥 *EXPECTED GUESTS:* ${formData.guests}`;
    }

    if (formData.specialRequests) {
      messageDetails += `%0A📝 *SPECIAL REQUESTS:* ${formData.specialRequests}`;
    }

    const message = `Hello Maritini Lounge,%0A%0AI would like to make a reservation:%0A%0A*${typeLabel}*%0A${messageDetails}`;
    const cleanPhone = siteConfig.whatsapp.replace(/\+/g, "");

    window.open(`https://wa.me/${cleanPhone}?text=${message}`, "_blank");
  };

  return (
    <section id="booking" className="bg-[#1A1C22] py-24 px-6 lg:px-12 border-b border-white/10 select-none">
      <div className="max-w-4xl mx-auto text-left">
        {/* Header */}
        <div className="mb-12">
          <span className="text-[11px] uppercase tracking-[0.25em] text-[#D9823B] font-medium block mb-2">
            Reservations
          </span>
          <h2 className="font-serif text-4xl md:text-6xl text-[#F5F5F0] leading-tight mb-4">
            Book ahead online.
          </h2>
          <p className="text-xs sm:text-sm text-[#A7A9AD] font-light">
            Reserve a table, a room, or an event, then we'll confirm by phone or WhatsApp.
          </p>
          <a
            href={`https://wa.me/${siteConfig.whatsapp.replace(/\+/g, "")}`}
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs text-[#D9823B] font-medium block mt-2 hover:underline"
          >
            📞 WhatsApp us: {siteConfig.whatsapp}
          </a>
        </div>

        {/* Tab Selector */}
        <div className="flex border-b border-white/10 mb-8">
          <button
            onClick={() => setActiveTab("table")}
            className={`pb-3 pr-8 text-xs uppercase tracking-widest font-bold transition-colors ${
              activeTab === "table" ? "text-[#D9823B] border-b-2 border-[#D9823B]" : "text-[#A7A9AD] hover:text-[#F5F5F0]"
            }`}
          >
            Table / Brunch
          </button>
          <button
            onClick={() => setActiveTab("room")}
            className={`pb-3 px-8 text-xs uppercase tracking-widest font-bold transition-colors ${
              activeTab === "room" ? "text-[#D9823B] border-b-2 border-[#D9823B]" : "text-[#A7A9AD] hover:text-[#F5F5F0]"
            }`}
          >
            Room Booking
          </button>
          <button
            onClick={() => setActiveTab("event")}
            className={`pb-3 pl-8 text-xs uppercase tracking-widest font-bold transition-colors ${
              activeTab === "event" ? "text-[#D9823B] border-b-2 border-[#D9823B]" : "text-[#A7A9AD] hover:text-[#F5F5F0]"
            }`}
          >
            Private Event
          </button>
        </div>

        {/* Form Container */}
        <form onSubmit={handleWhatsAppSubmit} className="bg-[#30333B] bg-gradient-to-br from-[#30333B] via-[#24272E] to-[#1A1C22] border border-white/10 rounded-2xl p-6 sm:p-8 space-y-6 shadow-2xl">
          
          {/* Row 1: Contact Info (3 Columns) */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            <div>
              <label className="text-[10px] uppercase tracking-wider text-[#A7A9AD] block mb-2 font-bold">
                FULL NAME
              </label>
              <input
                type="text"
                required
                placeholder="e.g. David Makali"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full bg-[#1A1C22] border border-white/10 rounded-lg px-4 py-3 text-xs text-[#F5F5F0] placeholder-[#A7A9AD]/50 focus:border-[#D9823B] focus:outline-none"
              />
            </div>
            <div>
              <label className="text-[10px] uppercase tracking-wider text-[#A7A9AD] block mb-2 font-bold">
                PHONE NUMBER
              </label>
              <input
                type="text"
                required
                placeholder="+254 7XX XXX XXX"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                className="w-full bg-[#1A1C22] border border-white/10 rounded-lg px-4 py-3 text-xs text-[#F5F5F0] placeholder-[#A7A9AD]/50 focus:border-[#D9823B] focus:outline-none"
              />
            </div>
            <div>
              <label className="text-[10px] uppercase tracking-wider text-[#A7A9AD] block mb-2 font-bold">
                EMAIL ADDRESS (OPTIONAL)
              </label>
              <input
                type="email"
                placeholder="makali@example.com"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="w-full bg-[#1A1C22] border border-white/10 rounded-lg px-4 py-3 text-xs text-[#F5F5F0] placeholder-[#A7A9AD]/50 focus:border-[#D9823B] focus:outline-none"
              />
            </div>
          </div>

          {/* Dynamic 2-Column Pairing based on Active Tab */}
          {activeTab === "table" && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <label className="text-[10px] uppercase tracking-wider text-[#A7A9AD] block mb-2 font-bold">
                  RESERVATION DATE
                </label>
                <input
                  type="date"
                  required
                  min={todayDate}
                  onClick={(e) => (e.target as HTMLInputElement).showPicker?.()}
                  value={formData.checkIn}
                  onChange={(e) => setFormData({ ...formData, checkIn: e.target.value })}
                  className="w-full bg-[#1A1C22] border border-white/10 rounded-lg px-4 py-3 text-xs text-[#F5F5F0] focus:border-[#D9823B] focus:outline-none cursor-pointer [color-scheme:dark]"
                />
              </div>
              <div>
                <label className="text-[10px] uppercase tracking-wider text-[#A7A9AD] block mb-2 font-bold">
                  ESTIMATED ARRIVAL TIME
                </label>
                <input
                  type="time"
                  required
                  onClick={(e) => (e.target as HTMLInputElement).showPicker?.()}
                  value={formData.arrivalTime}
                  onChange={(e) => setFormData({ ...formData, arrivalTime: e.target.value })}
                  className="w-full bg-[#1A1C22] border border-white/10 rounded-lg px-4 py-3 text-xs text-[#F5F5F0] focus:border-[#D9823B] focus:outline-none cursor-pointer [color-scheme:dark]"
                />
              </div>
              <div>
                <label className="text-[10px] uppercase tracking-wider text-[#A7A9AD] block mb-2 font-bold">
                  SEATING AREA PREFERENCE
                </label>
                <select
                  value={formData.seatingPreference}
                  onChange={(e) => setFormData({ ...formData, seatingPreference: e.target.value })}
                  className="w-full bg-[#1A1C22] border border-white/10 rounded-lg px-4 py-3 text-xs text-[#F5F5F0] focus:border-[#D9823B] focus:outline-none"
                >
                  <option>Garden Restaurant</option>
                  <option>Main Indoor Lounge</option>
                  <option>The Bar Area</option>
                  <option>VIP / Private Terrace</option>
                  <option>No Preference / First Available</option>
                </select>
              </div>
              <div>
                <label className="text-[10px] uppercase tracking-wider text-[#A7A9AD] block mb-2 font-bold">
                  GUESTS
                </label>
                <select
                  value={formData.guests}
                  onChange={(e) => setFormData({ ...formData, guests: e.target.value })}
                  className="w-full bg-[#1A1C22] border border-white/10 rounded-lg px-4 py-3 text-xs text-[#F5F5F0] focus:border-[#D9823B] focus:outline-none"
                >
                  <option>1 guest</option>
                  <option>2 guests</option>
                  <option>3–5 guests</option>
                  <option>6+ guests</option>
                </select>
              </div>
            </div>
          )}

          {activeTab === "room" && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <label className="text-[10px] uppercase tracking-wider text-[#A7A9AD] block mb-2 font-bold">
                  CHECK-IN DATE
                </label>
                <input
                  type="date"
                  required
                  min={todayDate}
                  onClick={(e) => (e.target as HTMLInputElement).showPicker?.()}
                  value={formData.checkIn}
                  onChange={(e) => setFormData({ ...formData, checkIn: e.target.value })}
                  className="w-full bg-[#1A1C22] border border-white/10 rounded-lg px-4 py-3 text-xs text-[#F5F5F0] focus:border-[#D9823B] focus:outline-none cursor-pointer [color-scheme:dark]"
                />
              </div>
              <div>
                <label className="text-[10px] uppercase tracking-wider text-[#A7A9AD] block mb-2 font-bold">
                  CHECK-OUT DATE
                </label>
                <input
                  type="date"
                  required
                  min={formData.checkIn || todayDate}
                  onClick={(e) => (e.target as HTMLInputElement).showPicker?.()}
                  value={formData.checkOut}
                  onChange={(e) => setFormData({ ...formData, checkOut: e.target.value })}
                  className="w-full bg-[#1A1C22] border border-white/10 rounded-lg px-4 py-3 text-xs text-[#F5F5F0] focus:border-[#D9823B] focus:outline-none cursor-pointer [color-scheme:dark]"
                />
              </div>
              <div>
                <label className="text-[10px] uppercase tracking-wider text-[#A7A9AD] block mb-2 font-bold">
                  ROOM TYPE
                </label>
                <select
                  value={formData.roomType}
                  onChange={(e) => setFormData({ ...formData, roomType: e.target.value })}
                  className="w-full bg-[#1A1C22] border border-white/10 rounded-lg px-4 py-3 text-xs text-[#F5F5F0] focus:border-[#D9823B] focus:outline-none"
                >
                  <option>Standard Room Double</option>
                  <option>Standard Room Single</option>
                </select>
              </div>
              <div>
                <label className="text-[10px] uppercase tracking-wider text-[#A7A9AD] block mb-2 font-bold">
                  GUESTS
                </label>
                <select
                  value={formData.guests}
                  onChange={(e) => setFormData({ ...formData, guests: e.target.value })}
                  className="w-full bg-[#1A1C22] border border-white/10 rounded-lg px-4 py-3 text-xs text-[#F5F5F0] focus:border-[#D9823B] focus:outline-none"
                >
                  <option>1 guest</option>
                  <option>2 guests</option>
                  <option>3–5 guests</option>
                  <option>6+ guests</option>
                </select>
              </div>
            </div>
          )}

          {activeTab === "event" && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <label className="text-[10px] uppercase tracking-wider text-[#A7A9AD] block mb-2 font-bold">
                  EVENT DATE
                </label>
                <input
                  type="date"
                  required
                  min={todayDate}
                  onClick={(e) => (e.target as HTMLInputElement).showPicker?.()}
                  value={formData.checkIn}
                  onChange={(e) => setFormData({ ...formData, checkIn: e.target.value })}
                  className="w-full bg-[#1A1C22] border border-white/10 rounded-lg px-4 py-3 text-xs text-[#F5F5F0] focus:border-[#D9823B] focus:outline-none cursor-pointer [color-scheme:dark]"
                />
              </div>
              <div>
                <label className="text-[10px] uppercase tracking-wider text-[#A7A9AD] block mb-2 font-bold">
                  SPACE RENTAL SLOT
                </label>
                <select
                  value={formData.eventSlot}
                  onChange={(e) => setFormData({ ...formData, eventSlot: e.target.value })}
                  className="w-full bg-[#1A1C22] border border-white/10 rounded-lg px-4 py-3 text-xs text-[#F5F5F0] focus:border-[#D9823B] focus:outline-none"
                >
                  <option>Morning Block (8:00 AM – 12:00 PM)</option>
                  <option>Afternoon Block (12:00 PM – 5:00 PM)</option>
                  <option>Evening Block (6:00 PM – Midnight)</option>
                  <option>Full Day Space Hire (8:00 AM – Midnight)</option>
                </select>
              </div>
              <div>
                <label className="text-[10px] uppercase tracking-wider text-[#A7A9AD] block mb-2 font-bold">
                  EVENT TYPE
                </label>
                <select
                  value={formData.eventType}
                  onChange={(e) => setFormData({ ...formData, eventType: e.target.value })}
                  className="w-full bg-[#1A1C22] border border-white/10 rounded-lg px-4 py-3 text-xs text-[#F5F5F0] focus:border-[#D9823B] focus:outline-none"
                >
                  <option>Birthday Party</option>
                  <option>Corporate Dinner / Mixer</option>
                  <option>Graduation Celebration</option>
                  <option>Custom Photo / Video Shoot</option>
                  <option>Cocktail Gathering</option>
                  <option>Other Private Function</option>
                </select>
              </div>
              <div>
                <label className="text-[10px] uppercase tracking-wider text-[#A7A9AD] block mb-2 font-bold">
                  EXPECTED GUESTS
                </label>
                <select
                  value={formData.guests}
                  onChange={(e) => setFormData({ ...formData, guests: e.target.value })}
                  className="w-full bg-[#1A1C22] border border-white/10 rounded-lg px-4 py-3 text-xs text-[#F5F5F0] focus:border-[#D9823B] focus:outline-none"
                >
                  <option>10–20 guests</option>
                  <option>21–50 guests</option>
                  <option>51–100 guests</option>
                  <option>100+ guests (Full Garden Closure)</option>
                </select>
              </div>
            </div>
          )}

          {/* Contextual Special Requests */}
          <div>
            <label className="text-[10px] uppercase tracking-wider text-[#A7A9AD] block mb-2 font-bold">
              SPECIAL REQUESTS (OPTIONAL)
            </label>
            <textarea
              rows={3}
              placeholder={getPlaceholder()}
              value={formData.specialRequests}
              onChange={(e) => setFormData({ ...formData, specialRequests: e.target.value })}
              className="w-full bg-[#1A1C22] border border-white/10 rounded-lg px-4 py-3 text-xs text-[#F5F5F0] placeholder-[#A7A9AD]/50 focus:border-[#D9823B] focus:outline-none"
            />
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className="w-full bg-[#D9823B] hover:bg-[#C5702A] text-[#1A1C22] font-bold text-xs uppercase tracking-widest py-4 rounded-xl transition-all shadow-lg"
          >
            Reserve via WhatsApp
          </button>

          <p className="text-[11px] text-[#A3A3A3] text-center leading-relaxed">
            By submitting this request, you agree to our{" "}
            <Link href="/privacy-policy" className="text-[#D9823B] hover:underline">
              Privacy Policy
            </Link>
          </p>
        </form>
      </div>
    </section>
  );
}