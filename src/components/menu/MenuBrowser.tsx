"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { formatPrice, type MenuCategory, type MenuItem } from "@/lib/supabase";

type Section = "food" | "drinks";

/* Height of your fixed navbar. If the sticky bar hides under it (or leaves a gap), adjust these two. */
const STICKY_TOP = "top-[76px] lg:top-[84px]";
const SCROLL_MARGIN = "scroll-mt-[220px] lg:scroll-mt-[230px]";

const PHONE_DISPLAY = "0740 129 040";
const PHONE_TEL = "+254740129040";

export default function MenuBrowser({
  categories,
  items,
}: {
  categories: MenuCategory[];
  items: MenuItem[];
}) {
  const [section, setSection] = useState<Section>("food");
  const [query, setQuery] = useState("");
  const [activeId, setActiveId] = useState<string | null>(null);

  // Open on Drinks when the link is /menu?section=drinks (e.g. from the bar section)
  useEffect(() => {
    const requested = new URLSearchParams(window.location.search).get("section");
    if (requested === "drinks" || requested === "food") setSection(requested);
  }, []);

  const menuTopRef = useRef<HTMLDivElement>(null);
  const chipBarRef = useRef<HTMLDivElement>(null);

  // Food first, then drinks, each in staff-set order
  const orderedCategories = useMemo(
    () =>
      [...categories].sort((a, b) =>
        a.section === b.section ? a.sort_order - b.sort_order : a.section === "food" ? -1 : 1
      ),
    [categories]
  );

  const itemsByCategory = useMemo(() => {
    const map = new Map<string, MenuItem[]>();
    for (const item of items) {
      const list = map.get(item.category_id) ?? [];
      list.push(item);
      map.set(item.category_id, list);
    }
    map.forEach((list) => list.sort((a, b) => a.sort_order - b.sort_order));
    return map;
  }, [items]);

  const q = query.trim().toLowerCase();
  const searching = q.length > 0;

  // What to show: the chosen section, or search results across the whole menu
  const groups = useMemo(() => {
    const base = searching
      ? orderedCategories
      : orderedCategories.filter((c) => c.section === section);

    return base
      .map((category) => {
        const all = itemsByCategory.get(category.id) ?? [];
        const list = searching
          ? all.filter(
              (i) =>
                category.name.toLowerCase().includes(q) ||
                i.name.toLowerCase().includes(q) ||
                (i.description ?? "").toLowerCase().includes(q)
            )
          : all;
        return { category, items: list };
      })
      .filter((g) => g.items.length > 0);
  }, [orderedCategories, itemsByCategory, section, searching, q]);

  // Highlight the category chip for the part of the menu on screen
  useEffect(() => {
    if (searching) return;
    const sections = groups
      .map((g) => document.getElementById(`cat-${g.category.id}`))
      .filter(Boolean) as HTMLElement[];
    if (sections.length === 0) return;

    setActiveId(groups[0].category.id);
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting);
        if (visible.length > 0) {
          visible.sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
          setActiveId(visible[0].target.id.replace("cat-", ""));
        }
      },
      { rootMargin: "-240px 0px -55% 0px" }
    );
    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, [groups, searching]);

  // Keep the active chip in view inside the scrolling chip bar
  useEffect(() => {
    const bar = chipBarRef.current;
    const chip = activeId ? document.getElementById(`chip-${activeId}`) : null;
    if (!bar || !chip) return;
    bar.scrollTo({
      left: chip.offsetLeft - bar.clientWidth / 2 + chip.clientWidth / 2,
      behavior: "smooth",
    });
  }, [activeId]);

  function switchSection(next: Section) {
    setSection(next);
    setQuery("");
    menuTopRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  function jumpTo(categoryId: string) {
    document.getElementById(`cat-${categoryId}`)?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  const menuIsEmpty = categories.length === 0 || items.length === 0;

  return (
    <main>
      {/* Page header */}
      <header className="pt-32 lg:pt-40 pb-10 px-6 lg:px-16 max-w-7xl mx-auto">
        <span className="text-[10px] uppercase tracking-[0.25em] text-[#D9823B] font-medium block mb-3">
          THE MENU
        </span>
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl leading-tight">
            Eat, drink, <br />
            <span className="italic font-normal">stay a while.</span>
          </h1>
          <p className="text-[#A7A9AD] text-xs sm:text-sm max-w-md font-light leading-relaxed">
            Kenyan favourites from the kitchen, jumbo dishes for sharing, house cocktails and a full bar. Tap a
            category to jump straight to it, or search for something specific.
          </p>
        </div>
      </header>

      <div ref={menuTopRef} className={SCROLL_MARGIN} />

      {menuIsEmpty ? (
        <div className="max-w-7xl mx-auto px-6 lg:px-16 pb-24">
          <div className="border border-dashed border-white/15 rounded-3xl py-16 px-6 text-center">
            <p className="font-serif text-2xl mb-2">Our menu is being updated.</p>
            <p className="text-xs sm:text-sm text-[#A7A9AD] font-light">
              Call us on{" "}
              <a href={`tel:${PHONE_TEL}`} className="text-[#D9823B] hover:text-[#F5F5F0]">
                {PHONE_DISPLAY}
              </a>{" "}
              for today&apos;s menu.
            </p>
          </div>
        </div>
      ) : (
        <>
          {/* Sticky controls */}
          <div
            className={`sticky ${STICKY_TOP} z-30 bg-[#1A1C22]/95 backdrop-blur-md border-y border-white/10`}
          >
            <div className="max-w-7xl mx-auto px-6 lg:px-16 pt-4 pb-3">
              <div className="flex flex-col sm:flex-row gap-3 sm:items-center justify-between">
                {/* Food / Drinks */}
                <div className="flex gap-2" role="tablist" aria-label="Menu section">
                  {(["food", "drinks"] as Section[]).map((s) => (
                    <button
                      key={s}
                      type="button"
                      role="tab"
                      aria-selected={!searching && section === s}
                      onClick={() => switchSection(s)}
                      className={`text-[11px] uppercase tracking-widest px-6 py-2.5 rounded-full font-bold transition-all ${
                        !searching && section === s
                          ? "bg-[#D9823B] text-[#1A1C22]"
                          : "bg-[#24272E] text-[#A7A9AD] hover:text-[#F5F5F0] border border-white/10"
                      }`}
                    >
                      {s === "food" ? "Food" : "Drinks"}
                    </button>
                  ))}
                </div>

                {/* Search */}
                <div className="relative sm:w-72">
                  <input
                    type="search"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Search the menu…"
                    aria-label="Search the menu"
                    className="w-full bg-[#24272E] border border-white/10 focus:border-[#D9823B] outline-none rounded-full pl-5 pr-10 py-2.5 text-sm text-[#F5F5F0] placeholder:text-[#6B6E74] transition-colors"
                  />
                  {searching && (
                    <button
                      type="button"
                      onClick={() => setQuery("")}
                      aria-label="Clear search"
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-[#A7A9AD] hover:text-[#F5F5F0] text-sm px-1"
                    >
                      ✕
                    </button>
                  )}
                </div>
              </div>

              {/* Category chips */}
              {!searching && (
                <div
                  ref={chipBarRef}
                  className="flex gap-2 overflow-x-auto mt-3 pb-1 -mx-1 px-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
                >
                  {groups.map(({ category }) => (
                    <button
                      key={category.id}
                      id={`chip-${category.id}`}
                      type="button"
                      onClick={() => jumpTo(category.id)}
                      className={`shrink-0 text-[10px] uppercase tracking-widest px-4 py-2 rounded-full font-semibold transition-colors ${
                        activeId === category.id
                          ? "bg-[#F5F5F0] text-[#1A1C22]"
                          : "text-[#A7A9AD] hover:text-[#F5F5F0] border border-white/10"
                      }`}
                    >
                      {category.name}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Menu */}
          <div className="max-w-7xl mx-auto px-6 lg:px-16 py-12 lg:py-16">
            {searching && (
              <p className="text-xs text-[#A7A9AD] mb-8">
                {groups.length === 0
                  ? `Nothing on the menu matches "${query.trim()}".`
                  : `Results for "${query.trim()}"`}
              </p>
            )}

            <div className="space-y-16">
              {groups.map(({ category, items: list }) => (
                <section key={category.id} id={`cat-${category.id}`} className={SCROLL_MARGIN}>
                  <div className="mb-6 pb-4 border-b border-white/10">
                    {searching && (
                      <span className="text-[9px] uppercase tracking-[0.2em] text-[#A7A9AD] block mb-1">
                        {category.section === "food" ? "Food" : "Drinks"}
                      </span>
                    )}
                    <h2 className="font-serif text-3xl sm:text-4xl">{category.name}</h2>
                    {category.note && (
                      <p className="text-xs text-[#D9823B] mt-2 italic">{category.note}</p>
                    )}
                  </div>

                  <ul className="grid grid-cols-1 lg:grid-cols-2 gap-x-14">
                    {list.map((item) => (
                      <li key={item.id} className="py-4 border-b border-white/5">
                        <div className="flex items-baseline gap-3">
                          <h3 className="font-serif text-lg text-[#F5F5F0] leading-snug">{item.name}</h3>
                          <span
                            aria-hidden="true"
                            className="flex-1 border-b border-dotted border-white/15 -translate-y-1 min-w-4"
                          />
                          <span className="text-sm font-semibold text-[#D9823B] whitespace-nowrap">
                            {formatPrice(item.price)}
                          </span>
                        </div>
                        {item.description && (
                          <p className="text-xs text-[#A7A9AD] font-light leading-relaxed mt-1 pr-16">
                            {item.description}
                          </p>
                        )}
                      </li>
                    ))}
                  </ul>
                </section>
              ))}
            </div>

            <p className="text-[11px] text-[#6B6E74] leading-relaxed mt-16 pt-6 border-t border-white/10">
              Prices are in Kenya shillings and may change. Alcoholic drinks are not sold to persons under 18. Please
              drink responsibly.
            </p>
          </div>
        </>
      )}
    </main>
  );
}