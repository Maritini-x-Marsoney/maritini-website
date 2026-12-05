"use client";

import { FormEvent, useCallback, useEffect, useState } from "react";
import type { Session } from "@supabase/supabase-js";
import { supabase, formatDay, todayInNairobi, type Poster } from "@/lib/supabase";

const MAX_MB = 8;
const ALLOWED_TYPES = ["image/jpeg", "image/png", "image/webp"];

/* ---------- small helpers ---------- */

function toYMD(d: Date): string {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

// Default "show until" date = the coming Sunday (or today if it's Sunday)
function comingSunday(): string {
  const d = new Date(`${todayInNairobi()}T00:00:00`);
  d.setDate(d.getDate() + ((7 - d.getDay()) % 7));
  return toYMD(d);
}

function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "")
    .slice(0, 40);
}

const inputClass =
  "w-full bg-[#1A1C22] border border-white/15 focus:border-[#D9823B] outline-none rounded-xl px-4 py-3 text-sm text-[#F5F5F0] placeholder:text-[#6B6E74] transition-colors";
const labelClass = "text-[10px] uppercase tracking-[0.2em] text-[#A7A9AD] font-semibold block mb-2";

/* ---------- page ---------- */

export default function AdminPage() {
  const [session, setSession] = useState<Session | null>(null);
  const [checking, setChecking] = useState(true);

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      setSession(data.session);
      setChecking(false);
    });
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, newSession) => setSession(newSession));
    return () => subscription.unsubscribe();
  }, []);

  return (
    <div className="min-h-screen bg-[#1A1C22] text-[#F5F5F0]">
      {checking ? (
        <div className="min-h-screen flex items-center justify-center text-sm text-[#A7A9AD]">Loading…</div>
      ) : session ? (
        <Dashboard email={session.user.email ?? ""} />
      ) : (
        <LoginForm />
      )}
    </div>
  );
}

/* ---------- login ---------- */

function LoginForm() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function handleLogin(e: FormEvent) {
    e.preventDefault();
    setBusy(true);
    setError("");
    const { error } = await supabase.auth.signInWithPassword({ email: email.trim(), password });
    if (error) setError(error.message);
    setBusy(false);
  }

  return (
    <div className="min-h-screen flex items-center justify-center px-6">
      <form
        onSubmit={handleLogin}
        className="w-full max-w-sm bg-[#24272E] border border-white/10 rounded-3xl p-8"
      >
        <span className="text-[10px] uppercase tracking-[0.25em] text-[#D9823B] font-medium block mb-2">
          MARITINI · STAFF PORTAL
        </span>
        <h1 className="font-serif text-3xl mb-8">
          Welcome <span className="italic font-normal">back.</span>
        </h1>

        <label className={labelClass} htmlFor="email">Email</label>
        <input
          id="email"
          type="email"
          autoComplete="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className={`${inputClass} mb-5`}
        />

        <label className={labelClass} htmlFor="password">Password</label>
        <input
          id="password"
          type="password"
          autoComplete="current-password"
          required
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className={`${inputClass} mb-6`}
        />

        {error && <p className="text-xs text-red-400 mb-4">{error}</p>}

        <button
          type="submit"
          disabled={busy}
          className="w-full bg-[#D9823B] hover:bg-[#C5702A] disabled:opacity-60 text-[#1A1C22] font-bold text-xs uppercase tracking-widest py-4 rounded-full transition-all"
        >
          {busy ? "Signing in…" : "Sign in"}
        </button>
      </form>
    </div>
  );
}

/* ---------- dashboard ---------- */

function Dashboard({ email }: { email: string }) {
  const [posters, setPosters] = useState<Poster[]>([]);
  const [loadingList, setLoadingList] = useState(true);

  // form
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [title, setTitle] = useState("");
  const [endsOn, setEndsOn] = useState(comingSunday());
  const [label, setLabel] = useState("");
  const [inputKey, setInputKey] = useState(0); // bump to clear the file picker
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState<{ type: "ok" | "error"; text: string } | null>(null);

  const today = todayInNairobi();

  const loadPosters = useCallback(async () => {
    setLoadingList(true);
    const { data, error } = await supabase
      .from("posters")
      .select("*")
      .order("ends_on", { ascending: false });
    if (!error && data) setPosters(data as Poster[]);
    setLoadingList(false);
  }, []);

  useEffect(() => {
    loadPosters();
  }, [loadPosters]);

  // free the preview image from memory when it changes
  useEffect(() => {
    return () => {
      if (preview) URL.revokeObjectURL(preview);
    };
  }, [preview]);

  function handleFileChange(f: File | null) {
    setMessage(null);
    if (!f) {
      setFile(null);
      setPreview(null);
      return;
    }
    if (!ALLOWED_TYPES.includes(f.type)) {
      setMessage({ type: "error", text: "Please choose a JPG, PNG or WEBP image." });
      return;
    }
    if (f.size > MAX_MB * 1024 * 1024) {
      setMessage({ type: "error", text: `That image is too big. Please keep it under ${MAX_MB} MB.` });
      return;
    }
    setFile(f);
    setPreview(URL.createObjectURL(f));
    if (!title) setTitle(f.name.replace(/\.[^.]+$/, "").replace(/[-_]+/g, " "));
  }

  function resetForm() {
    setFile(null);
    setPreview(null);
    setTitle("");
    setLabel("");
    setEndsOn(comingSunday());
    setInputKey((k) => k + 1);
  }

  async function handleUpload(e: FormEvent) {
    e.preventDefault();
    if (!file) {
      setMessage({ type: "error", text: "Please choose a poster image first." });
      return;
    }
    if (endsOn < today) {
      setMessage({ type: "error", text: "The 'show until' date has already passed." });
      return;
    }

    setBusy(true);
    setMessage(null);

    const ext = file.name.split(".").pop()?.toLowerCase() || "jpg";
    const path = `${Date.now()}-${slugify(title) || "poster"}.${ext}`;

    // 1. upload the image
    const { error: uploadError } = await supabase.storage
      .from("posters")
      .upload(path, file, { cacheControl: "3600", contentType: file.type });

    if (uploadError) {
      setMessage({ type: "error", text: "The image didn't upload. Check your connection and try again." });
      setBusy(false);
      return;
    }

    const {
      data: { publicUrl },
    } = supabase.storage.from("posters").getPublicUrl(path);

    // 2. save the poster details
    const { error: dbError } = await supabase.from("posters").insert({
      title: title.trim() || "Weekly update",
      image_url: publicUrl,
      image_path: path,
      label: label.trim() || null,
      ends_on: endsOn,
    });

    if (dbError) {
      await supabase.storage.from("posters").remove([path]); // tidy up the orphan image
      setMessage({ type: "error", text: "Something went wrong saving the poster. Please try again." });
      setBusy(false);
      return;
    }

    resetForm();
    setMessage({ type: "ok", text: "Poster is live on the What's On page." });
    setBusy(false);
    loadPosters();
  }

  async function handleDelete(poster: Poster) {
    if (!window.confirm(`Remove "${poster.title}" from the website?`)) return;
    await supabase.storage.from("posters").remove([poster.image_path]);
    const { error } = await supabase.from("posters").delete().eq("id", poster.id);
    if (error) {
      setMessage({ type: "error", text: "Couldn't remove that poster. Please try again." });
      return;
    }
    loadPosters();
  }

  const livePosters = posters.filter((p) => p.ends_on >= today);
  const pastPosters = posters.filter((p) => p.ends_on < today);

  return (
    <div className="max-w-6xl mx-auto px-5 sm:px-8 py-8 sm:py-12">
      {/* Top bar */}
      <header className="flex flex-wrap items-center justify-between gap-4 mb-10 pb-6 border-b border-white/10">
        <div>
          <span className="text-[10px] uppercase tracking-[0.25em] text-[#D9823B] font-medium block mb-1">
            MARITINI · STAFF PORTAL
          </span>
          <h1 className="font-serif text-3xl sm:text-4xl">
            What&apos;s on <span className="italic font-normal">updates.</span>
          </h1>
        </div>
        <div className="flex items-center gap-4">
          <a
            href="/whats-on"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[10px] uppercase tracking-widest text-[#A7A9AD] hover:text-[#D9823B] font-bold transition-colors"
          >
            View page ↗
          </a>
          <button
            type="button"
            onClick={() => supabase.auth.signOut()}
            className="text-[10px] uppercase tracking-widest border border-white/20 hover:border-[#D9823B] rounded-full px-4 py-2 font-bold transition-colors"
            title={email}
          >
            Sign out
          </button>
        </div>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        {/* Upload form */}
        <form
          onSubmit={handleUpload}
          className="lg:col-span-5 bg-[#24272E] border border-white/10 rounded-3xl p-6 sm:p-8 h-fit"
        >
          <h2 className="font-serif text-2xl mb-6">Add a poster</h2>

          <label className={labelClass} htmlFor="poster-file">Poster image</label>
          <label
            htmlFor="poster-file"
            className="block border border-dashed border-white/20 hover:border-[#D9823B] rounded-2xl p-4 mb-6 cursor-pointer text-center transition-colors"
          >
            {preview ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={preview} alt="Poster preview" className="max-h-72 mx-auto rounded-xl" />
            ) : (
              <span className="block py-8 text-sm text-[#A7A9AD]">
                Tap to choose an image
                <span className="block text-[11px] mt-1 text-[#6B6E74]">JPG, PNG or WEBP · up to {MAX_MB} MB</span>
              </span>
            )}
          </label>
          <input
            key={inputKey}
            id="poster-file"
            type="file"
            accept={ALLOWED_TYPES.join(",")}
            onChange={(e) => handleFileChange(e.target.files?.[0] ?? null)}
            className="sr-only"
          />

          <label className={labelClass} htmlFor="title">Title</label>
          <input
            id="title"
            type="text"
            required
            maxLength={80}
            placeholder="e.g. Weekend Specials"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className={`${inputClass} mb-5`}
          />

          <div className="grid grid-cols-2 gap-4 mb-6">
            <div>
              <label className={labelClass} htmlFor="ends-on">Show until</label>
              <input
                id="ends-on"
                type="date"
                required
                min={today}
                value={endsOn}
                onChange={(e) => setEndsOn(e.target.value)}
                className={`${inputClass} [color-scheme:dark]`}
              />
            </div>
            <div>
              <label className={labelClass} htmlFor="label">Tag (optional)</label>
              <input
                id="label"
                type="text"
                maxLength={24}
                placeholder="This weekend"
                value={label}
                onChange={(e) => setLabel(e.target.value)}
                className={inputClass}
              />
            </div>
          </div>

          {message && (
            <p className={`text-xs mb-4 ${message.type === "ok" ? "text-emerald-400" : "text-red-400"}`}>
              {message.text}
            </p>
          )}

          <button
            type="submit"
            disabled={busy}
            className="w-full bg-[#D9823B] hover:bg-[#C5702A] disabled:opacity-60 text-[#1A1C22] font-bold text-xs uppercase tracking-widest py-4 rounded-full transition-all"
          >
            {busy ? "Uploading…" : "Publish poster"}
          </button>
        </form>

        {/* Poster list */}
        <div className="lg:col-span-7">
          <h2 className="font-serif text-2xl mb-1">On the website now</h2>
          <p className="text-xs text-[#A7A9AD] mb-6">
            Posters disappear on their own after their &quot;show until&quot; date.
          </p>

          {loadingList ? (
            <p className="text-sm text-[#A7A9AD]">Loading posters…</p>
          ) : livePosters.length === 0 ? (
            <p className="text-sm text-[#A7A9AD] border border-dashed border-white/15 rounded-2xl p-8 text-center">
              No live posters. The What&apos;s On page is showing the &quot;updates on the way&quot; message.
            </p>
          ) : (
            <PosterGrid posters={livePosters} status="live" onDelete={handleDelete} />
          )}

          {pastPosters.length > 0 && (
            <>
              <h3 className="text-[10px] uppercase tracking-[0.2em] text-[#A7A9AD] font-semibold mt-12 mb-4">
                Ended (hidden from the website)
              </h3>
              <PosterGrid posters={pastPosters} status="ended" onDelete={handleDelete} />
            </>
          )}
        </div>
      </div>
    </div>
  );
}

function PosterGrid({
  posters,
  status,
  onDelete,
}: {
  posters: Poster[];
  status: "live" | "ended";
  onDelete: (p: Poster) => void;
}) {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
      {posters.map((p) => (
        <div
          key={p.id}
          className={`bg-[#24272E] border border-white/10 rounded-2xl overflow-hidden flex flex-col ${
            status === "ended" ? "opacity-50" : ""
          }`}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={p.image_url} alt={p.title} loading="lazy" className="w-full aspect-[3/4] object-cover" />
          <div className="p-3 flex-1 flex flex-col">
            <p className="text-sm font-medium leading-snug mb-1 line-clamp-2">{p.title}</p>
            <p className="text-[10px] uppercase tracking-wider text-[#A7A9AD] mb-3">
              {status === "live" ? `Until ${formatDay(p.ends_on)}` : `Ended ${formatDay(p.ends_on)}`}
            </p>
            <button
              type="button"
              onClick={() => onDelete(p)}
              className="mt-auto text-[10px] uppercase tracking-widest text-red-400 hover:text-red-300 font-bold text-left transition-colors"
            >
              Remove
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}