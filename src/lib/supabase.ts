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

/* Menu: one row in "menu_categories" */
export type MenuCategory = {
  id: string;
  section: "food" | "drinks";
  name: string;
  note: string | null; // e.g. "Served with ugali, chapati, potato wedges or rice."
  sort_order: number;
};

/* Menu: one row in "menu_items" */
export type MenuItem = {
  id: string;
  category_id: string;
  name: string;
  description: string | null;
  price: number; // in KSh, whole shillings
  is_available: boolean; // false = hidden from the website
  sort_order: number;
};

/* 1600 → "KSh 1,600" */
export function formatPrice(price: number): string {
  return `KSh ${price.toLocaleString("en-KE")}`;
}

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