import type { Metadata } from "next";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import MenuBrowser from "@/components/menu/MenuBrowser";
import { supabase, type MenuCategory, type MenuItem } from "@/lib/supabase";

export const metadata: Metadata = {
  title: "Menu: Food, Cocktails & Drinks",
  description:
    "The full Maritini menu with prices: jumbo dishes, mbuzi choma, kienyeji, Indian dishes, pizza, house cocktails, beers, wines and spirits. Bungoma.",
  alternates: { canonical: "/menu" },
  openGraph: {
    url: "/menu",
    title: "The Maritini Menu | Bungoma",
    description: "Kenyan favourites, jumbo dishes, house cocktails and a full bar, with prices.",
    images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: "The Maritini, Home of Rhumba in Bungoma" }],
  },
};

// Staff edits show on the website within 60 seconds
export const revalidate = 60;

export default async function MenuPage() {
  const [{ data: categories }, { data: items }] = await Promise.all([
    supabase
      .from("menu_categories")
      .select("id, section, name, note, sort_order")
      .order("sort_order"),
    supabase
      .from("menu_items")
      .select("id, category_id, name, description, price, is_available, sort_order")
      .eq("is_available", true)
      .order("sort_order"),
  ]);

  return (
    <div className="min-h-screen bg-[#1A1C22] text-[#F5F5F0]">
      <Navbar />
      <MenuBrowser
        categories={(categories ?? []) as MenuCategory[]}
        items={(items ?? []) as MenuItem[]}
      />
      <Footer />
    </div>
  );
}