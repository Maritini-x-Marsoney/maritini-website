"use client";

import { useState } from "react";
import { siteConfig } from "@/config/siteData";

export default function Booking() {
  const [activeTab, setActiveTab] = useState<"room" | "table" | "event">("room");
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    checkIn: "",
    checkOut: "",
    guests: "2 guests",
    roomType: "Standard Room — KSh 3,500",
    specialRequests: "",
  });

  const handleWhatsAppSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const typeLabel =
      activeTab === "room"
        ? "Room Booking"
        : activeTab === "table"
        ? "Table / Brunch Reservation"
        : "Private Event Enquiry";

    const message = `Hello Maritini Lounge,%0A%0AI would like to make a *${typeLabel}*:%0A- *Name:* ${formData.name}%0A- *Phone/WhatsApp:* ${formData.phone}%0A- *Check-in/Date:* ${formData.checkIn}%0A- *Check-out:* ${formData.checkOut || "N/A"}%0A- *Guests:* ${formData.guests}%0A- *Room/Option:* ${formData.roomType}%0A- *Special Requests:* ${formData.specialRequests || "None"}`;

    const cleanPhone = siteConfig.whatsapp.replace(/\+/g, "");
    window.open(`https://wa.me/${cleanPhone}?text=${message}`, "_blank");
  };

  return (
    <section id="booking" className="bg-[#0A0A0A] py-24 px-6 lg:px-12 border-b border-[#1A1A1A]">
      <div className="max-w-4xl mx-auto text-left">
        {/* Header */}
        <div className="mb-12">
          <span className="text-[11px] uppercase tracking-[0.25em] text-[#D9823B] font-medium block mb-2">
            Reservations
          </span>
          <h2 className="font-serif text-4xl md:text-6xl text-[#F5F5F0] leading-tight mb-4">
            Book ahead online.
          </h2>
          <p className="text-xs sm:text-sm text-[#A3A3A3]">
            Reserve a room, a table, or an event — we'll confirm by phone or WhatsApp.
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
        <div className="flex border-b border-[#1A1A1A] mb-8">
          <button
            onClick={() => setActiveTab("room")}
            className={`pb-3 pr-8 text-xs uppercase tracking-widest font-bold transition-colors ${
              activeTab === "room" ? "text-[#D9823B] border-b-2 border-[#D9823B]" : "text-[#A3A3A3]"
            }`}
          >
            Room Booking
          </button>
          <button
            onClick={() => setActiveTab("table")}
            className={`pb-3 px-8 text-xs uppercase tracking-widest font-bold transition-colors ${
              activeTab === "table" ? "text-[#D9823B] border-b-2 border-[#D9823B]" : "text-[#A3A3A3]"
            }`}
          >
            Table / Brunch
          </button>
          <button
            onClick={() => setActiveTab("event")}
            className={`pb-3 pl-8 text-xs uppercase tracking-widest font-bold transition-colors ${
              activeTab === "event" ? "text-[#D9823B] border-b-2 border-[#D9823B]" : "text-[#A3A3A3]"
            }`}
          >
            Private Event
          </button>
        </div>

        {/* Form Container */}
        <form onSubmit={handleWhatsAppSubmit} className="bg-[#121212] border border-[#1A1A1A] rounded-2xl p-6 sm:p-8 space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div>
              <label className="text-[10px] uppercase tracking-wider text-[#A3A3A3] block mb-2 font-medium">
                Your Name
              </label>
              <input
                type="text"
                required
                placeholder="e.g. John Otieno"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full bg-[#0A0A0A] border border-[#262626] rounded-lg px-4 py-3 text-xs text-[#F5F5F0] focus:border-[#D9823B] focus:outline-none"
              />
            </div>
            <div>
              <label className="text-[10px] uppercase tracking-wider text-[#A3A3A3] block mb-2 font-medium">
                Phone / WhatsApp
              </label>
              <input
                type="text"
                required
                placeholder="+254 7XX XXX XXX"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                className="w-full bg-[#0A0A0A] border border-[#262626] rounded-lg px-4 py-3 text-xs text-[#F5F5F0] focus:border-[#D9823B] focus:outline-none"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div>
              <label className="text-[10px] uppercase tracking-wider text-[#A3A3A3] block mb-2 font-medium">
                {activeTab === "room" ? "Check-In" : "Date"}
              </label>
              <input
                type="date"
                required
                value={formData.checkIn}
                onChange={(e) => setFormData({ ...formData, checkIn: e.target.value })}
                className="w-full bg-[#0A0A0A] border border-[#262626] rounded-lg px-4 py-3 text-xs text-[#F5F5F0] focus:border-[#D9823B] focus:outline-none"
              />
            </div>
            {activeTab === "room" && (
              <div>
                <label className="text-[10px] uppercase tracking-wider text-[#A3A3A3] block mb-2 font-medium">
                  Check-Out
                </label>
                <input
                  type="date"
                  required
                  value={formData.checkOut}
                  onChange={(e) => setFormData({ ...formData, checkOut: e.target.value })}
                  className="w-full bg-[#0A0A0A] border border-[#262626] rounded-lg px-4 py-3 text-xs text-[#F5F5F0] focus:border-[#D9823B] focus:outline-none"
                />
              </div>
            )}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div>
              <label className="text-[10px] uppercase tracking-wider text-[#A3A3A3] block mb-2 font-medium">
                Guests
              </label>
              <select
                value={formData.guests}
                onChange={(e) => setFormData({ ...formData, guests: e.target.value })}
                className="w-full bg-[#0A0A0A] border border-[#262626] rounded-lg px-4 py-3 text-xs text-[#F5F5F0] focus:border-[#D9823B] focus:outline-none"
              >
                <option>1 guest</option>
                <option>2 guests</option>
                <option>3–5 guests</option>
                <option>6+ guests</option>
              </select>
            </div>
            {activeTab === "room" && (
              <div>
                <label className="text-[10px] uppercase tracking-wider text-[#A3A3A3] block mb-2 font-medium">
                  Room Type
                </label>
                <select
                  value={formData.roomType}
                  onChange={(e) => setFormData({ ...formData, roomType: e.target.value })}
                  className="w-full bg-[#0A0A0A] border border-[#262626] rounded-lg px-4 py-3 text-xs text-[#F5F5F0] focus:border-[#D9823B] focus:outline-none"
                >
                  <option>Standard Room — KSh 3,500</option>
                  <option>Deluxe Room — KSh 5,000</option>
                  <option>Family Suite — KSh 8,500</option>
                </select>
              </div>
            )}
          </div>

          <div>
            <label className="text-[10px] uppercase tracking-wider text-[#A3A3A3] block mb-2 font-medium">
              Special Requests (Optional)
            </label>
            <textarea
              rows={3}
              placeholder="Anything else we should know..."
              value={formData.specialRequests}
              onChange={(e) => setFormData({ ...formData, specialRequests: e.target.value })}
              className="w-full bg-[#0A0A0A] border border-[#262626] rounded-lg px-4 py-3 text-xs text-[#F5F5F0] focus:border-[#D9823B] focus:outline-none"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-[#D9823B] hover:bg-[#C5702A] text-[#0A0A0A] font-bold text-xs uppercase tracking-widest py-4 rounded-xl transition-all shadow-lg"
          >
            Request {activeTab === "room" ? "Room Booking" : "Reservation"} via WhatsApp
          </button>
        </form>
      </div>
    </section>
  );
}