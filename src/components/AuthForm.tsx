"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";

interface AuthResponse {
  message?: string;
  errors?: Record<string, string[]>;
}

const FIELD_CLASS =
  "w-full rounded-xl bg-[#1d1d23] px-4 py-3 text-sm text-white placeholder-zinc-500 outline-none ring-1 ring-transparent transition focus:bg-[#23232b] focus:ring-[#7c3aed]/70";

export default function AuthForm() {
  const router = useRouter();

  const [pending, setPending] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setPending(true);
    setError(null);

    const formData = new FormData(event.currentTarget);
    const payload = Object.fromEntries(formData.entries());

    try {
      const response = await fetch("/api/auth/login", {
        method: "POST",
        headers: {
          Accept: "application/json",
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      const data: AuthResponse = await response.json().catch(() => ({}));

      if (!response.ok) {
        const firstFieldError = data.errors
          ? Object.values(data.errors)[0]?.[0]
          : undefined;

        setError(firstFieldError ?? data.message ?? "Something went wrong");
        setPending(false);
        return;
      }

      router.replace("/dashboard");
      router.refresh();
    } catch {
      setError("Unable to reach the server. Please try again.");
      setPending(false);
    }
  }

  return (
    <div className="w-full max-w-md rounded-3xl bg-[#131317] p-8 shadow-2xl shadow-black/40 sm:p-10">
      <Link href="/" className="inline-flex items-center gap-3">
        <span className="inline-block h-7 w-3.5 rounded-r-full bg-[#7c3aed]" />
        <span className="text-xs font-medium text-zinc-400">
          / bookstore.local
        </span>
      </Link>

      <p className="mt-8 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#a78bfa]">
        Staff &amp; Members
      </p>
      <h1 className="mt-2 text-2xl font-bold tracking-tight text-white">
        Welcome back
      </h1>
      <p className="mt-2 text-xs leading-relaxed text-zinc-400">
        Sign in to manage inventory, transactions, and your saved shelves.
      </p>

      <form onSubmit={handleSubmit} className="mt-7 space-y-3">
        <div>
          <label htmlFor="email" className="sr-only">
            Email
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            autoComplete="email"
            placeholder="you@bookstore.local"
            className={FIELD_CLASS}
          />
        </div>

        <div>
          <label htmlFor="password" className="sr-only">
            Password
          </label>
          <input
            id="password"
            name="password"
            type="password"
            required
            autoComplete="current-password"
            placeholder="Password"
            className={FIELD_CLASS}
          />
        </div>

        <button
          type="submit"
          disabled={pending}
          className="mt-2 w-full rounded-xl bg-[#7c3aed] py-3 text-sm font-semibold text-white shadow-lg shadow-purple-600/25 transition hover:bg-[#6d28d9] disabled:cursor-not-allowed disabled:opacity-60"
        >
          {pending ? "Working…" : "Sign In"}
        </button>
      </form>

      <div aria-live="polite" className="mt-4">
        {error && (
          <p className="rounded-xl bg-rose-500/10 px-3.5 py-2.5 text-xs text-rose-300">
            {error}
          </p>
        )}
      </div>

      <Link
        href="/dashboard"
        className="mt-6 block text-xs font-medium text-zinc-500 transition hover:text-zinc-300"
      >
        Browse the catalog without signing in →
      </Link>
    </div>
  );
}
