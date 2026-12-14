"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { supabase, todayInNairobi } from "@/lib/supabase";

type Latest = { title: string; label: string | null };

/* Small pill in the hero that points to the newest live What's On poster.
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
      className="group inline-flex items-center gap-3 max-w-full mb-6 rounded-full border border-white/15 bg-[#1A1C22]/60 backdrop-blur-md pl-1.5 pr-4 py-1.5 hover:border-[#D9823B]/60 transition-colors motion-safe:animate-[fadeIn_0.6s_ease-out]"
    >
      <span className="flex items-center gap-1.5 shrink-0 rounded-full bg-[#D9823B]/15 px-2.5 py-1 text-[9px] uppercase tracking-[0.2em] font-bold text-[#D9823B]">
        <span className="relative flex h-1.5 w-1.5">
          <span className="absolute inline-flex h-full w-full rounded-full bg-[#D9823B] opacity-60 motion-safe:animate-ping" />
          <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-[#D9823B]" />
        </span>
        {poster.label || "This week"}
      </span>
      <span className="text-xs text-[#F5F5F0] truncate">{poster.title}</span>
      <span className="shrink-0 text-xs text-[#D9823B] group-hover:translate-x-1 transition-transform">→</span>
    </Link>
  );
}