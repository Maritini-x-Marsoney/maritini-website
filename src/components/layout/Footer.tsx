"use client";

import Link from "next/link";
import { siteConfig } from "@/config/siteData";

export default function Footer() {
  const googleMapUrl =
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3989.6247041347206!2d34.56086957453297!3d0.5644606635977603!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x1781d73478f354ad%3A0x7f923d58a8313747!2sThe%20Maritini%20Lounge%20and%20Garden%20Restaurant!5e0!3m2!1sen!2ske!4v1793467073035!5m2!1sen!2ske";

  return (
    <footer className="bg-[#0A0A0A] border-t border-[#1A1A1A] pt-24 pb-12 px-6 lg:px-12 text-left">
      <div className="max-w-7xl mx-auto">
        {/* Find Us Header & Map */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 mb-20 items-center">
          <div className="lg:col-span-5">
            <span className="text-[11px] uppercase tracking-[0.25em] text-[#D9823B] font-medium block mb-2">
              Find Us
            </span>
            <h2 className="font-serif text-4xl md:text-6xl text-[#F5F5F0] leading-tight mb-4">
              Right here in <br />
              <span className="italic font-normal text-[#F5F5F0]">Bungoma.</span>
            </h2>
            <p className="text-xs sm:text-sm text-[#A3A3A3] leading-relaxed mb-8">
              Easy to find, easy to love. Whether you're passing through or planning a stay, The Maritini Lounge is your perfect stop.
            </p>

            <div className="space-y-4 text-xs">
              <div>
                <span className="text-[10px] uppercase tracking-widest text-[#A3A3A3] block mb-1">
                  Address
                </span>
                <p className="text-[#F5F5F0] font-medium">
                  {siteConfig.name} <br />
                  {siteConfig.location}
                </p>
              </div>

              <div>
                <span className="text-[10px] uppercase tracking-widest text-[#A3A3A3] block mb-1">
                  Phone / WhatsApp
                </span>
                <p className="text-[#F5F5F0] font-medium">{siteConfig.whatsapp}</p>
              </div>

              <div>
                <span className="text-[10px] uppercase tracking-widest text-[#A3A3A3] block mb-1">
                  Hours
                </span>
                <p className="text-[#F5F5F0] font-medium">{siteConfig.hours}</p>
              </div>
            </div>
          </div>

          {/* Exact Location Google Map Frame */}
          <div className="lg:col-span-7 bg-[#121212] border border-[#1A1A1A] rounded-3xl overflow-hidden h-[350px] lg:h-[420px] relative">
            <a
              href="https://maps.google.com/?q=The+Maritini+Lounge+and+Garden+Restaurant+Bungoma"
              target="_blank"
              rel="noopener noreferrer"
              className="absolute top-4 left-4 z-10 bg-[#0A0A0A]/90 border border-[#262626] text-[#F5F5F0] hover:text-[#D9823B] text-[10px] uppercase tracking-widest px-4 py-2 rounded-lg backdrop-blur-md transition-colors"
            >
              Open in Maps ↗
            </a>

            <iframe
              title="The Maritini Lounge and Garden Restaurant Map"
              src={googleMapUrl}
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="strict-origin-when-cross-origin"
            />
          </div>
        </div>

        {/* Footer Navigation Columns */}
        <div className="border-t border-[#1A1A1A] pt-12 grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          <div>
            <span className="font-serif text-2xl text-[#F5F5F0] font-bold block mb-1">
              Maritini
            </span>
            <span className="text-[9px] uppercase tracking-[0.25em] text-[#D9823B] block mb-3">
              Bungoma, Kenya
            </span>
            <p className="text-xs text-[#A3A3A3] leading-relaxed">
              Your favourite place to stay, eat, drink, and unwind in Bungoma.
            </p>
          </div>

          <div>
            <span className="text-[10px] uppercase tracking-widest text-[#D9823B] font-medium block mb-4">
              Visit
            </span>
            <ul className="space-y-2 text-xs text-[#A3A3A3]">
              <li><Link href="#rooms" className="hover:text-[#F5F5F0]">Maritini Residency</Link></li>
              <li><Link href="#bar" className="hover:text-[#F5F5F0]">The Bar</Link></li>
              <li><Link href="#garden" className="hover:text-[#F5F5F0]">Open-air Garden</Link></li>
              <li><Link href="#carwash" className="hover:text-[#F5F5F0]">Car Wash</Link></li>
            </ul>
          </div>

          <div>
            <span className="text-[10px] uppercase tracking-widest text-[#D9823B] font-medium block mb-4">
              Events
            </span>
            <ul className="space-y-2 text-xs text-[#A3A3A3]">
              <li><Link href="#events" className="hover:text-[#F5F5F0]">Open Mic Sessions</Link></li>
              <li><Link href="#events" className="hover:text-[#F5F5F0]">Live Rhumba</Link></li>
              <li><Link href="#events" className="hover:text-[#F5F5F0]">EPL Match Days</Link></li>
              <li><Link href="#booking" className="hover:text-[#F5F5F0]">Private Bookings</Link></li>
            </ul>
          </div>

          <div>
            <span className="text-[10px] uppercase tracking-widest text-[#D9823B] font-medium block mb-4">
              Contact
            </span>
            <ul className="space-y-2 text-xs text-[#A3A3A3]">
              <li>{siteConfig.whatsapp}</li>
              <li>{siteConfig.email}</li>
              <li><a href="https://instagram.com/themaritinilounge" target="_blank" rel="noreferrer" className="hover:text-[#F5F5F0]">Instagram</a></li>
            </ul>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-[#1A1A1A] pt-6 flex flex-col sm:flex-row justify-between items-center text-[10px] text-[#A3A3A3]">
          <p>© 2026 The Maritini Lounge · Bungoma, Kenya</p>
          <Link href="#booking" className="text-[#D9823B] hover:underline uppercase tracking-widest font-bold mt-2 sm:mt-0">
            Book Now →
          </Link>
        </div>
      </div>
    </footer>
  );
}