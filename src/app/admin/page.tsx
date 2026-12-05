"use client";

import { FormEvent, useEffect, useState } from "react";
import type { Session } from "@supabase/supabase-js";
import { supabase } from "@/lib/supabase";
import PostersManager from "@/components/admin/PostersManager";
import MenuManager from "@/components/admin/MenuManager";
import { inputClass, labelClass, primaryButton, ghostButton } from "@/components/admin/ui";

type Tab = "whats-on" | "menu";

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
    if (error) {
      setError(
        error.message === "Invalid login credentials"
          ? "Wrong email or password. Please try again."
          : error.message
      );
    }
    setBusy(false);
  }

  return (
    <div className="min-h-screen flex items-center justify-center px-6">
      <form onSubmit={handleLogin} className="w-full max-w-sm bg-[#24272E] border border-white/10 rounded-3xl p-8">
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

        <button type="submit" disabled={busy} className={`w-full py-4 ${primaryButton}`}>
          {busy ? "Signing in…" : "Sign in"}
        </button>
      </form>
    </div>
  );
}

/* ---------- dashboard ---------- */

function Dashboard({ email }: { email: string }) {
  const [tab, setTab] = useState<Tab>("whats-on");

  // Remember the last tab on this device
  useEffect(() => {
    try {
      const saved = localStorage.getItem("maritini-admin-tab");
      if (saved === "menu" || saved === "whats-on") setTab(saved);
    } catch {}
  }, []);

  function choose(next: Tab) {
    setTab(next);
    try {
      localStorage.setItem("maritini-admin-tab", next);
    } catch {}
  }

  const tabs: { id: Tab; label: string; page: string }[] = [
    { id: "whats-on", label: "What's On", page: "/whats-on" },
    { id: "menu", label: "Menu", page: "/menu" },
  ];
  const current = tabs.find((t) => t.id === tab)!;

  return (
    <div className="max-w-6xl mx-auto px-5 sm:px-8 py-8 sm:py-12">
      {/* Top bar */}
      <header className="flex flex-wrap items-center justify-between gap-4 mb-8">
        <div>
          <span className="text-[10px] uppercase tracking-[0.25em] text-[#D9823B] font-medium block mb-1">
            MARITINI · STAFF PORTAL
          </span>
          <h1 className="font-serif text-3xl sm:text-4xl">
            Keep the website <span className="italic font-normal">fresh.</span>
          </h1>
        </div>
        <div className="flex items-center gap-4">
          <a
            href={current.page}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[10px] uppercase tracking-widest text-[#A7A9AD] hover:text-[#D9823B] font-bold transition-colors"
          >
            View page ↗
          </a>
          <button
            type="button"
            onClick={() => supabase.auth.signOut()}
            className={`${ghostButton} px-4 py-2`}
            title={email}
          >
            Sign out
          </button>
        </div>
      </header>

      {/* Tabs */}
      <nav className="flex gap-6 border-b border-white/10 mb-10" aria-label="Portal sections">
        {tabs.map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => choose(t.id)}
            aria-current={tab === t.id ? "page" : undefined}
            className={`pb-3 -mb-px text-[11px] uppercase tracking-widest font-bold border-b-2 transition-colors ${
              tab === t.id
                ? "border-[#D9823B] text-[#F5F5F0]"
                : "border-transparent text-[#A7A9AD] hover:text-[#F5F5F0]"
            }`}
          >
            {t.label}
          </button>
        ))}
      </nav>

      {tab === "whats-on" ? <PostersManager /> : <MenuManager />}
    </div>
  );
}