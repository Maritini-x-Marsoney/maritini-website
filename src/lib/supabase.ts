import { createClient } from "@supabase/supabase-js";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseKey) {
  throw new Error(
    "Missing Supabase keys. Add NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY to .env.local, then restart the dev server."
  );
}

export const supabase = createClient(supabaseUrl, supabaseKey);

/* One row in the "posters" table */
export type Poster = {
  id: string;
  title: string;
  image_url: string; // public link to the image (used on the website)
  image_path: string; // file name inside the storage bucket (used for deleting)
  label: string | null; // e.g. "This weekend"
  ends_on: string; // "YYYY-MM-DD" — last day the poster shows
  created_at: string;
};

/* Today's date in Kenya as "YYYY-MM-DD", whatever timezone the visitor's device is in */
export function todayInNairobi(): string {
  return new Date().toLocaleDateString("en-CA", { timeZone: "Africa/Nairobi" });
}

/* "2026-12-07" → "Sun, 7 Dec" */
export function formatDay(ymd: string): string {
  return new Date(`${ymd}T00:00:00`).toLocaleDateString("en-KE", {
    weekday: "short",
    day: "numeric",
    month: "short",
  });
}