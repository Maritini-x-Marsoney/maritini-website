"use client";

import { FormEvent, useCallback, useEffect, useMemo, useState } from "react";
import { supabase, formatPrice, type MenuCategory, type MenuItem } from "@/lib/supabase";
import { ghostButton, inputClass, labelClass, primaryButton } from "./ui";

type Section = "food" | "drinks";
type Message = { type: "ok" | "error"; text: string } | null;
type ItemValues = { name: string; description: string | null; price: number; category_id: string };
type CategoryValues = { name: string; note: string | null };

const SAVED = "Saved. The website updates within a minute.";

export default function MenuManager() {
  const [section, setSection] = useState<Section>("food");
  const [categories, setCategories] = useState<MenuCategory[]>([]);
  const [items, setItems] = useState<MenuItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState<Set<string>>(new Set());
  const [editingItem, setEditingItem] = useState<string | null>(null); // item id, or "new:<categoryId>"
  const [editingCategory, setEditingCategory] = useState<string | null>(null); // category id, or "new"
  const [message, setMessage] = useState<Message>(null);

  const load = useCallback(async () => {
    const [cats, its] = await Promise.all([
      supabase.from("menu_categories").select("*").order("sort_order"),
      supabase.from("menu_items").select("*").order("sort_order"),
    ]);
    if (cats.error || its.error) {
      setMessage({ type: "error", text: "Couldn't load the menu. Check your connection and refresh the page." });
    } else {
      setCategories(cats.data as MenuCategory[]);
      setItems(its.data as MenuItem[]);
    }
    setLoading(false);
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  // Success messages fade after a few seconds
  useEffect(() => {
    if (message?.type !== "ok") return;
    const t = setTimeout(() => setMessage(null), 3500);
    return () => clearTimeout(t);
  }, [message]);

  const sectionCategories = useMemo(
    () => categories.filter((c) => c.section === section).sort((a, b) => a.sort_order - b.sort_order),
    [categories, section]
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
  const matches = (item: MenuItem) =>
    item.name.toLowerCase().includes(q) || (item.description ?? "").toLowerCase().includes(q);

  function toggleOpen(id: string) {
    setOpen((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }

  function switchSection(next: Section) {
    setSection(next);
    setEditingItem(null);
    setEditingCategory(null);
  }

  /* ---------- item actions ---------- */

  async function saveItem(values: ItemValues, existing?: MenuItem): Promise<boolean> {
    if (existing) {
      const { error } = await supabase.from("menu_items").update(values).eq("id", existing.id);
      if (error) {
        setMessage({ type: "error", text: "Couldn't save that item. Please try again." });
        return false;
      }
    } else {
      const siblings = itemsByCategory.get(values.category_id) ?? [];
      const sort_order = siblings.length ? Math.max(...siblings.map((s) => s.sort_order)) + 10 : 10;
      const { error } = await supabase.from("menu_items").insert({ ...values, sort_order });
      if (error) {
        setMessage({ type: "error", text: "Couldn't add that item. Please try again." });
        return false;
      }
    }
    setEditingItem(null);
    setOpen((prev) => new Set(prev).add(values.category_id));
    setMessage({ type: "ok", text: SAVED });
    await load();
    return true;
  }

  async function toggleAvailable(item: MenuItem) {
    const next = !item.is_available;
    setItems((prev) => prev.map((i) => (i.id === item.id ? { ...i, is_available: next } : i)));
    const { error } = await supabase.from("menu_items").update({ is_available: next }).eq("id", item.id);
    if (error) {
      setItems((prev) => prev.map((i) => (i.id === item.id ? { ...i, is_available: !next } : i)));
      setMessage({ type: "error", text: "Couldn't change that. Please try again." });
    }
  }

  async function deleteItem(item: MenuItem) {
    if (!window.confirm(`Delete "${item.name}" from the menu completely?\n\nTip: to hide it for a while (e.g. sold out), use the switch instead.`)) return;
    const { error } = await supabase.from("menu_items").delete().eq("id", item.id);
    if (error) {
      setMessage({ type: "error", text: "Couldn't delete that item. Please try again." });
      return;
    }
    setEditingItem(null);
    setMessage({ type: "ok", text: `"${item.name}" deleted.` });
    await load();
  }

  /* ---------- category actions ---------- */

  async function saveCategory(values: CategoryValues, existing?: MenuCategory): Promise<boolean> {
    if (existing) {
      const { error } = await supabase.from("menu_categories").update(values).eq("id", existing.id);
      if (error) {
        setMessage({ type: "error", text: "Couldn't save that category. Please try again." });
        return false;
      }
    } else {
      const sort_order = sectionCategories.length
        ? Math.max(...sectionCategories.map((c) => c.sort_order)) + 10
        : 10;
      const { data, error } = await supabase
        .from("menu_categories")
        .insert({ ...values, section, sort_order })
        .select("id")
        .single();
      if (error) {
        setMessage({ type: "error", text: "Couldn't add that category. Please try again." });
        return false;
      }
      if (data) setOpen((prev) => new Set(prev).add(data.id));
    }
    setEditingCategory(null);
    setMessage({ type: "ok", text: SAVED });
    await load();
    return true;
  }

  async function moveCategory(category: MenuCategory, direction: -1 | 1) {
    const index = sectionCategories.findIndex((c) => c.id === category.id);
    const neighbour = sectionCategories[index + direction];
    if (!neighbour) return;
    const [a, b] = await Promise.all([
      supabase.from("menu_categories").update({ sort_order: neighbour.sort_order }).eq("id", category.id),
      supabase.from("menu_categories").update({ sort_order: category.sort_order }).eq("id", neighbour.id),
    ]);
    if (a.error || b.error) setMessage({ type: "error", text: "Couldn't move that category. Please try again." });
    await load();
  }

  async function deleteCategory(category: MenuCategory) {
    const count = itemsByCategory.get(category.id)?.length ?? 0;
    const warning =
      count > 0
        ? `Delete the "${category.name}" category AND all ${count} items in it?\n\nThis can't be undone.`
        : `Delete the empty "${category.name}" category?`;
    if (!window.confirm(warning)) return;
    const { error } = await supabase.from("menu_categories").delete().eq("id", category.id);
    if (error) {
      setMessage({ type: "error", text: "Couldn't delete that category. Please try again." });
      return;
    }
    setEditingCategory(null);
    setMessage({ type: "ok", text: `"${category.name}" deleted.` });
    await load();
  }

  /* ---------- render ---------- */

  if (loading) return <p className="text-sm text-[#A7A9AD]">Loading the menu…</p>;

  const visibleCategories = sectionCategories.filter(
    (c) => !searching || c.name.toLowerCase().includes(q) || (itemsByCategory.get(c.id) ?? []).some(matches)
  );

  return (
    <div>
      {/* Controls */}
      <div className="flex flex-col sm:flex-row gap-3 sm:items-center justify-between mb-6">
        <div className="flex gap-2">
          {(["food", "drinks"] as Section[]).map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => switchSection(s)}
              className={`text-[11px] uppercase tracking-widest px-6 py-2.5 rounded-full font-bold transition-all ${
                section === s
                  ? "bg-[#D9823B] text-[#1A1C22]"
                  : "bg-[#24272E] text-[#A7A9AD] hover:text-[#F5F5F0] border border-white/10"
              }`}
            >
              {s === "food" ? "Food" : "Drinks"}
            </button>
          ))}
        </div>
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={`Find a ${section === "food" ? "dish" : "drink"}…`}
          className={`${inputClass} sm:w-72 rounded-full py-2.5`}
        />
      </div>

      <p className="text-xs text-[#A7A9AD] mb-6 leading-relaxed">
        Tap a category to open it. Use the switch to hide an item that&apos;s sold out, and <strong>Edit</strong> to
        change a name or price. Changes show on the website within a minute.
      </p>

      {message && (
        <p
          className={`text-xs mb-6 rounded-xl px-4 py-3 border ${
            message.type === "ok"
              ? "text-emerald-300 border-emerald-400/30 bg-emerald-400/5"
              : "text-red-300 border-red-400/30 bg-red-400/5"
          }`}
        >
          {message.text}
        </p>
      )}

      {/* Categories */}
      <div className="space-y-3">
        {visibleCategories.length === 0 && (
          <p className="text-sm text-[#A7A9AD] border border-dashed border-white/15 rounded-2xl p-8 text-center">
            {searching ? `Nothing in ${section} matches "${query.trim()}".` : "No categories yet. Add one below."}
          </p>
        )}

        {visibleCategories.map((category, index) => {
          const allItems = itemsByCategory.get(category.id) ?? [];
          const shownItems =
            searching && !category.name.toLowerCase().includes(q) ? allItems.filter(matches) : allItems;
          const expanded = searching || open.has(category.id);
          const hiddenCount = allItems.filter((i) => !i.is_available).length;

          return (
            <div key={category.id} className="bg-[#24272E] border border-white/10 rounded-2xl overflow-hidden">
              {/* Category header */}
              <div className="flex items-center gap-2 px-4 sm:px-5 py-4">
                <button
                  type="button"
                  onClick={() => toggleOpen(category.id)}
                  className="flex-1 flex items-center gap-3 text-left min-w-0"
                  aria-expanded={expanded}
                >
                  <span className={`text-[#D9823B] text-xs transition-transform ${expanded ? "rotate-90" : ""}`}>
                    ▶
                  </span>
                  <span className="min-w-0">
                    <span className="font-serif text-lg block truncate">{category.name}</span>
                    <span className="text-[10px] uppercase tracking-wider text-[#A7A9AD]">
                      {allItems.length} item{allItems.length === 1 ? "" : "s"}
                      {hiddenCount > 0 && ` · ${hiddenCount} hidden`}
                    </span>
                  </span>
                </button>

                {!searching && (
                  <div className="flex items-center gap-1 shrink-0">
                    <button
                      type="button"
                      onClick={() => moveCategory(category, -1)}
                      disabled={index === 0}
                      aria-label={`Move ${category.name} up`}
                      className="w-8 h-8 rounded-full text-[#A7A9AD] hover:text-[#F5F5F0] hover:bg-white/5 disabled:opacity-20"
                    >
                      ↑
                    </button>
                    <button
                      type="button"
                      onClick={() => moveCategory(category, 1)}
                      disabled={index === visibleCategories.length - 1}
                      aria-label={`Move ${category.name} down`}
                      className="w-8 h-8 rounded-full text-[#A7A9AD] hover:text-[#F5F5F0] hover:bg-white/5 disabled:opacity-20"
                    >
                      ↓
                    </button>
                    <button
                      type="button"
                      onClick={() => setEditingCategory(editingCategory === category.id ? null : category.id)}
                      className={`${ghostButton} px-3 py-1.5 ml-1`}
                    >
                      Edit
                    </button>
                  </div>
                )}
              </div>

              {editingCategory === category.id && (
                <div className="px-4 sm:px-5 pb-5">
                  <CategoryForm
                    initial={category}
                    onSave={(v) => saveCategory(v, category)}
                    onCancel={() => setEditingCategory(null)}
                    onDelete={() => deleteCategory(category)}
                  />
                </div>
              )}

              {/* Items */}
              {expanded && (
                <div className="border-t border-white/10">
                  {category.note && (
                    <p className="px-4 sm:px-5 pt-3 text-xs italic text-[#D9823B]">{category.note}</p>
                  )}
                  <ul>
                    {shownItems.map((item) =>
                      editingItem === item.id ? (
                        <li key={item.id} className="px-4 sm:px-5 py-4 border-b border-white/5 bg-[#1A1C22]/40">
                          <ItemForm
                            initial={item}
                            categories={sectionCategories}
                            onSave={(v) => saveItem(v, item)}
                            onCancel={() => setEditingItem(null)}
                            onDelete={() => deleteItem(item)}
                          />
                        </li>
                      ) : (
                        <li
                          key={item.id}
                          className={`flex items-center gap-3 px-4 sm:px-5 py-3 border-b border-white/5 ${
                            item.is_available ? "" : "opacity-50"
                          }`}
                        >
                          <div className="flex-1 min-w-0">
                            <p className="text-sm text-[#F5F5F0] truncate">{item.name}</p>
                            <p className="text-xs text-[#D9823B] font-semibold">{formatPrice(item.price)}</p>
                          </div>
                          <AvailabilitySwitch item={item} onToggle={() => toggleAvailable(item)} />
                          <button
                            type="button"
                            onClick={() => setEditingItem(item.id)}
                            className={`${ghostButton} px-3 py-1.5 shrink-0`}
                          >
                            Edit
                          </button>
                        </li>
                      )
                    )}
                  </ul>

                  {!searching && (
                    <div className="px-4 sm:px-5 py-4">
                      {editingItem === `new:${category.id}` ? (
                        <ItemForm
                          initial={{ name: "", description: null, price: 0, category_id: category.id }}
                          categories={sectionCategories}
                          onSave={(v) => saveItem(v)}
                          onCancel={() => setEditingItem(null)}
                        />
                      ) : (
                        <button
                          type="button"
                          onClick={() => setEditingItem(`new:${category.id}`)}
                          className="text-[10px] uppercase tracking-widest text-[#D9823B] hover:text-[#F5F5F0] font-bold transition-colors"
                        >
                          + Add item to {category.name}
                        </button>
                      )}
                    </div>
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* New category */}
      {!searching && (
        <div className="mt-6">
          {editingCategory === "new" ? (
            <div className="bg-[#24272E] border border-white/10 rounded-2xl p-5">
              <h3 className="font-serif text-lg mb-4">
                New {section === "food" ? "food" : "drinks"} category
              </h3>
              <CategoryForm
                initial={{ name: "", note: null }}
                onSave={(v) => saveCategory(v)}
                onCancel={() => setEditingCategory(null)}
              />
            </div>
          ) : (
            <button
              type="button"
              onClick={() => setEditingCategory("new")}
              className={`${ghostButton} px-5 py-3`}
            >
              + New {section === "food" ? "food" : "drinks"} category
            </button>
          )}
        </div>
      )}
    </div>
  );
}

/* ---------- small pieces ---------- */

function AvailabilitySwitch({ item, onToggle }: { item: MenuItem; onToggle: () => void }) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={item.is_available}
      aria-label={item.is_available ? `${item.name} is on the menu. Tap to hide.` : `${item.name} is hidden. Tap to show.`}
      onClick={onToggle}
      className="flex items-center gap-2 shrink-0"
    >
      <span className="hidden sm:inline text-[9px] uppercase tracking-wider text-[#A7A9AD] w-12 text-right">
        {item.is_available ? "On menu" : "Hidden"}
      </span>
      <span
        className={`relative w-10 h-6 rounded-full transition-colors ${
          item.is_available ? "bg-[#D9823B]" : "bg-white/15"
        }`}
      >
        <span
          className={`absolute top-1 w-4 h-4 rounded-full bg-[#F5F5F0] transition-all ${
            item.is_available ? "left-5" : "left-1"
          }`}
        />
      </span>
    </button>
  );
}

function ItemForm({
  initial,
  categories,
  onSave,
  onCancel,
  onDelete,
}: {
  initial: ItemValues;
  categories: MenuCategory[];
  onSave: (values: ItemValues) => Promise<boolean>;
  onCancel: () => void;
  onDelete?: () => void;
}) {
  const [name, setName] = useState(initial.name);
  const [description, setDescription] = useState(initial.description ?? "");
  const [price, setPrice] = useState(initial.price ? String(initial.price) : "");
  const [categoryId, setCategoryId] = useState(initial.category_id);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const cleanPrice = Number(price.replace(/[,\s]/g, "").replace(/^ksh/i, ""));
    if (!name.trim()) return setError("Please enter a name.");
    if (!Number.isInteger(cleanPrice) || cleanPrice < 0) return setError("Please enter the price as a whole number, e.g. 450.");
    setError("");
    setBusy(true);
    const ok = await onSave({
      name: name.trim(),
      description: description.trim() || null,
      price: cleanPrice,
      category_id: categoryId,
    });
    if (!ok) setBusy(false);
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="sm:col-span-2">
          <label className={labelClass}>Name</label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            maxLength={80}
            placeholder="e.g. Mbuzi Choma 1/2"
            className={inputClass}
            autoFocus
          />
        </div>
        <div>
          <label className={labelClass}>Price (KSh)</label>
          <input
            type="text"
            inputMode="numeric"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            placeholder="450"
            className={inputClass}
          />
        </div>
      </div>

      <div>
        <label className={labelClass}>Description (optional)</label>
        <textarea
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          maxLength={200}
          rows={2}
          placeholder="e.g. Served with ugali and kachumbari"
          className={`${inputClass} resize-none`}
        />
      </div>

      <div>
        <label className={labelClass}>Category</label>
        <select value={categoryId} onChange={(e) => setCategoryId(e.target.value)} className={inputClass}>
          {categories.map((c) => (
            <option key={c.id} value={c.id}>
              {c.name}
            </option>
          ))}
        </select>
      </div>

      {error && <p className="text-xs text-red-400">{error}</p>}

      <div className="flex flex-wrap items-center gap-3">
        <button type="submit" disabled={busy} className={`${primaryButton} px-6 py-3`}>
          {busy ? "Saving…" : "Save"}
        </button>
        <button type="button" onClick={onCancel} className={`${ghostButton} px-5 py-3`}>
          Cancel
        </button>
        {onDelete && (
          <button
            type="button"
            onClick={onDelete}
            className="ml-auto text-[10px] uppercase tracking-widest text-red-400 hover:text-red-300 font-bold"
          >
            Delete item
          </button>
        )}
      </div>
    </form>
  );
}

function CategoryForm({
  initial,
  onSave,
  onCancel,
  onDelete,
}: {
  initial: CategoryValues;
  onSave: (values: CategoryValues) => Promise<boolean>;
  onCancel: () => void;
  onDelete?: () => void;
}) {
  const [name, setName] = useState(initial.name);
  const [note, setNote] = useState(initial.note ?? "");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!name.trim()) return setError("Please enter a category name.");
    setError("");
    setBusy(true);
    const ok = await onSave({ name: name.trim(), note: note.trim() || null });
    if (!ok) setBusy(false);
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label className={labelClass}>Category name</label>
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          maxLength={40}
          placeholder="e.g. Grills & Light Bites"
          className={inputClass}
          autoFocus
        />
      </div>
      <div>
        <label className={labelClass}>Note under the heading (optional)</label>
        <input
          type="text"
          value={note}
          onChange={(e) => setNote(e.target.value)}
          maxLength={120}
          placeholder="e.g. Served with ugali, chapati, potato wedges or rice."
          className={inputClass}
        />
      </div>

      {error && <p className="text-xs text-red-400">{error}</p>}

      <div className="flex flex-wrap items-center gap-3">
        <button type="submit" disabled={busy} className={`${primaryButton} px-6 py-3`}>
          {busy ? "Saving…" : "Save"}
        </button>
        <button type="button" onClick={onCancel} className={`${ghostButton} px-5 py-3`}>
          Cancel
        </button>
        {onDelete && (
          <button
            type="button"
            onClick={onDelete}
            className="ml-auto text-[10px] uppercase tracking-widest text-red-400 hover:text-red-300 font-bold"
          >
            Delete category
          </button>
        )}
      </div>
    </form>
  );
}