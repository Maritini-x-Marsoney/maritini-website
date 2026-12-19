"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { OptimizedPicture } from "../ui/OptimizedMedia";
import { supabase, todayInNairobi } from "@/lib/supabase";

type Latest = { title: string; label: string | null };

/* A quiet line in the hero pointing to the newest live What's On poster.
   Shows nothing when no poster is live, so it never goes stale. */
export default function HeroAnnouncement() {
  const [poster, setPoster] = useState<Latest | null>(null);

  useEffect(() => {
    supabase
      .from("posters")
      .select("title, label")
      .gte("ends_on", todayInNairobi())
      .order("created_at", { ascending: false })
      .limit(1)
      .maybeSingle()
      .then(({ data }) => {
        if (data) setPoster(data as Latest);
      });
  }, []);

  if (!poster) return null;

  return (
    <Link
      href="/whats-on"
      className="group inline-flex items-center gap-3 max-w-full mb-7 motion-safe:animate-[fadeIn_0.6s_ease-out]"
    >
      {/* Emblem: turns one petal on hover */}
      <span
        aria-hidden="true"
        className="inline-flex w-[22px] h-[22px] shrink-0 brightness-125 transition-transform duration-700 ease-out group-hover:rotate-[60deg]"
      >
        <OptimizedPicture
          avifSrc="/images/brand/emblem.avif"
          webpSrc="/images/brand/emblem.webp"
          fallbackSrc="/images/brand/emblem.png"
          alt=""
          eager={true}
          className="w-full h-full object-contain"
        />
      </span>

      <span className="text-[11px] uppercase tracking-[0.25em] text-[#A7A9AD] font-medium shrink-0">
        {poster.label || "This week"}
      </span>

      <span aria-hidden="true" className="h-px w-6 bg-white/25 shrink-0" />

      <span className="font-serif italic text-base sm:text-lg text-[#F5F5F0] truncate border-b border-transparent group-hover:border-[#D9823B]/60 transition-colors">
        {poster.title}
      </span>

      <span className="shrink-0 text-sm text-[#D9823B] transition-transform group-hover:translate-x-1">→</span>
    </Link>
  );
}