"use client";

import Link from "next/link";
import { useState } from "react";
import BookCard, { CatalogBookItem } from "@/components/BookCard";

export interface GenreCardItem {
  id: string;
  title: string;
  description: string;
  imageUrl: string;
}

export interface AuthorItem {
  id: string;
  name: string;
  booksCount: string;
  avatarUrl: string;
}

interface BookCatalogClientProps {
  featuredMonstersBook: CatalogBookItem;
  featuredHarryPotterBook: CatalogBookItem;
  genres: GenreCardItem[];
  authors: AuthorItem[];
  initialSearches: string[];
}

export default function BookCatalogClient({
  featuredMonstersBook,
  featuredHarryPotterBook,
  genres,
  authors,
  initialSearches,
}: BookCatalogClientProps) {
  const [savedIds, setSavedIds] = useState<string[]>([]);
  const [recentSearches, setRecentSearches] = useState<string[]>(initialSearches);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedAuthor, setSelectedAuthor] = useState<string | null>(null);
  const [showAllAuthorsModal, setShowAllAuthorsModal] = useState(false);

  const toggleSaveItem = (id: string) => {
    setSavedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleSelectSearchTag = (tag: string) => {
    setSearchQuery(tag);
    setSelectedAuthor(null);
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = searchQuery.trim();
    if (!trimmed) return;
    setRecentSearches((prev) =>
      prev.includes(trimmed) ? prev : [trimmed, ...prev.slice(0, 7)]
    );
  };

  const sciFiGenre = genres[0];
  const fantasyGenre = genres[1];

  return (
    <main className="mx-auto max-w-[1380px] px-4 py-6 sm:px-6">
      {/* ==================== MAIN 4-COLUMN BENTO GRID ==================== */}
      <section className="grid grid-cols-1 gap-4 lg:grid-cols-12">
        {/* -------------------- COLUMN 1 (LEFT — 3 COLS) -------------------- */}
        <div className="flex flex-col gap-4 lg:col-span-3">
          {/* 1. Top-Left Featured Book Card */}
          <BookCard book={featuredMonstersBook} variant="featured" />

          {/* 2. Middle-Left Sci-Fi Genre Card */}
          <div className="group relative flex min-h-[210px] flex-col justify-between overflow-hidden rounded-3xl bg-[#141418] p-6">
            <img
              src={sciFiGenre.imageUrl}
              alt={sciFiGenre.title}
              className="absolute inset-0 h-full w-full object-cover opacity-70 transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0d0d10] via-[#0d0d10]/65 to-transparent" />

            <div className="relative z-10 mt-auto space-y-2 pt-16">
              <h3 className="text-lg font-bold text-white">{sciFiGenre.title}</h3>
              <div className="flex items-end justify-between gap-3">
                <p className="text-xs leading-relaxed text-zinc-300/80">
                  {sciFiGenre.description}
                </p>
                <button
                  type="button"
                  onClick={() => toggleSaveItem(sciFiGenre.id)}
                  className={`shrink-0 rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                    savedIds.includes(sciFiGenre.id)
                      ? "bg-[#7c3aed] text-white"
                      : "bg-white text-zinc-950 hover:bg-zinc-200"
                  }`}
                >
                  {savedIds.includes(sciFiGenre.id) ? "Added" : "+ Add"}
                </button>
              </div>
            </div>
          </div>

          {/* 3. Bottom-Left Purple Quote / Review Card */}
          <div className="flex flex-col items-center justify-center rounded-3xl bg-gradient-to-b from-[#291d46] via-[#1b142e] to-[#13111c] p-6 text-center">
            <div className="mb-3.5 flex h-9 w-9 items-center justify-center rounded-full bg-[#7c3aed] text-white shadow-lg shadow-purple-600/35">
              <svg
                className="h-4 w-4"
                viewBox="0 0 24 24"
                fill="currentColor"
                aria-hidden="true"
              >
                <path d="M9.983 3v7.391c0 5.704-3.731 9.57-8.983 10.609l-.995-2.151c2.432-.917 3.995-3.638 3.995-5.849h-4v-10h9.983zm14.017 0v7.391c0 5.704-3.748 9.571-9 10.609l-.996-2.151c2.433-.917 3.996-3.638 3.996-5.849h-3.983v-10h9.983z" />
              </svg>
            </div>
            <p className="text-xs leading-relaxed text-zinc-200/90 sm:text-[13px]">
              “A compelling book that stays with you long after the last page.
              Clear writing, strong message, and deeply enjoyable.”
            </p>
            <div
              className="mt-4 flex items-center gap-1.5 text-amber-400"
              aria-label="5 out of 5 stars"
            >
              {[0, 1, 2, 3, 4].map((star) => (
                <svg
                  key={star}
                  className="h-3.5 w-3.5"
                  viewBox="0 0 20 20"
                  fill="currentColor"
                >
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
              ))}
            </div>
          </div>
        </div>

        {/* -------------------- COLUMNS 2 & 3 (CENTER — 6 COLS) -------------------- */}
        <div className="flex flex-col gap-4 lg:col-span-6">
          {/* Top-Center Wide Hero Banner */}
          <div className="relative flex min-h-[215px] flex-col justify-between overflow-hidden rounded-3xl bg-gradient-to-r from-[#19191f] via-[#16161b] to-[#121216] p-6 sm:flex-row sm:items-center sm:p-7">
            <div className="relative z-10 max-w-[280px] space-y-3">
              <h1 className="text-2xl font-bold leading-tight tracking-tight text-white sm:text-[28px]">
                Best of crime and mystery books.
              </h1>
              <p className="text-xs leading-relaxed text-zinc-400 sm:text-[13px]">
                A gripping collection of the finest crime and mystery stories,
                filled with twists.
              </p>
              <div className="pt-1">
                <button
                  type="button"
                  onClick={() => {
                    setSearchQuery("");
                    setSelectedAuthor(null);
                  }}
                  className="inline-flex items-center gap-3 rounded-full bg-white py-1.5 pl-4 pr-1.5 text-xs font-semibold text-zinc-950 transition hover:bg-zinc-200"
                >
                  <span>Explore Books</span>
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-zinc-950 text-white">
                    <svg
                      className="h-3.5 w-3.5"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.2"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M5 12h14m-6-6 6 6-6 6"
                      />
                    </svg>
                  </span>
                </button>
              </div>
            </div>

            {/* Fanned Crime & Mystery Covers on Right */}
            <div className="relative mt-6 flex h-40 items-center justify-end sm:mt-0 sm:w-[48%]">
              <div className="relative h-36 w-24 -rotate-6 overflow-hidden rounded-xl bg-zinc-900 shadow-2xl">
                <img
                  src="https://covers.openlibrary.org/b/isbn/9780061208492-M.jpg"
                  alt="Shutter Island"
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="relative z-10 -ml-4 h-40 w-28 rotate-3 overflow-hidden rounded-xl bg-amber-400 shadow-2xl">
                <img
                  src="https://covers.openlibrary.org/b/isbn/9780307454546-M.jpg"
                  alt="The Girl with the Dragon Tattoo"
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="relative -ml-3 h-36 w-24 rotate-6 overflow-hidden rounded-xl bg-zinc-900 shadow-2xl">
                <img
                  src="https://covers.openlibrary.org/b/isbn/9780743493468-M.jpg"
                  alt="Angels and Demons"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
          </div>

          {/* Center 2x2 Sub-Grid */}
          <div className="grid flex-1 grid-cols-1 gap-4 sm:grid-cols-2">
            {/* Sub-Column A (Col 2): Fantasy Genre + Harry Potter */}
            <div className="flex flex-col gap-4">
              {/* Fantasy Genre Card */}
              <div className="group relative flex min-h-[215px] flex-col justify-between overflow-hidden rounded-3xl bg-[#141418] p-6">
                <img
                  src={fantasyGenre.imageUrl}
                  alt={fantasyGenre.title}
                  className="absolute inset-0 h-full w-full object-cover opacity-75 transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0d0d10] via-[#0d0d10]/60 to-transparent" />

                <div className="relative z-10 mt-auto space-y-2 pt-16">
                  <h3 className="text-lg font-bold text-white">
                    {fantasyGenre.title}
                  </h3>
                  <div className="flex items-end justify-between gap-3">
                    <p className="text-xs leading-relaxed text-zinc-300/80">
                      {fantasyGenre.description}
                    </p>
                    <button
                      type="button"
                      onClick={() => toggleSaveItem(fantasyGenre.id)}
                      className={`shrink-0 rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                        savedIds.includes(fantasyGenre.id)
                          ? "bg-[#7c3aed] text-white"
                          : "bg-white text-zinc-950 hover:bg-zinc-200"
                      }`}
                    >
                      {savedIds.includes(fantasyGenre.id) ? "Added" : "+ Add"}
                    </button>
                  </div>
                </div>
              </div>

              {/* Bottom-Center-Left: Harry Potter Card */}
              <div className="flex-1">
                <BookCard book={featuredHarryPotterBook} variant="compact" />
              </div>
            </div>

            {/* Sub-Column B (Col 3): Goosebumps + Karen William Author Card */}
            <div className="flex flex-col gap-4">
              {/* Goosebumps Featured Card */}
              <Link
                href="/books/3"
                className="group relative flex min-h-[340px] flex-1 flex-col justify-between overflow-hidden rounded-3xl bg-[#15151a] p-6 transition hover:shadow-2xl hover:shadow-black/50"
              >
                <img
                  src="https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=800&q=80"
                  alt="Goosebumps: The Werewolf of fever swamp"
                  className="absolute inset-0 h-full w-full object-cover opacity-75 transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#111115] via-[#111115]/75 to-transparent" />

                <div className="relative z-10 mt-auto space-y-2 pt-28">
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-zinc-300/75">
                    R.L Stine
                  </p>
                  <h3 className="text-lg font-bold leading-snug text-white">
                    Goosebumps: The Werewolf of fever swamp
                  </h3>
                  <p className="text-xs leading-relaxed text-zinc-300/80">
                    A creepy and fun adventure with just the right amount of
                    mystery and chills. Classic Goosebumps at its best.
                  </p>
                </div>
              </Link>

              {/* Featured Author Card: Karen William */}
              <div className="group relative flex min-h-[165px] flex-col justify-end overflow-hidden rounded-3xl bg-[#16161b] p-6">
                <img
                  src="https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?auto=format&fit=crop&w=800&q=80"
                  alt="Karen William"
                  className="absolute inset-0 h-full w-full object-cover opacity-70 transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0d0d10] via-[#0d0d10]/55 to-transparent" />

                <div className="relative z-10 flex items-end justify-between gap-3">
                  <div>
                    <h3 className="text-base font-bold text-white">
                      Karen William
                    </h3>
                    <p className="text-xs text-zinc-300/80">450 Books</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => toggleSaveItem("author-karen-william")}
                    className={`shrink-0 rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                      savedIds.includes("author-karen-william")
                        ? "bg-[#7c3aed] text-white"
                        : "bg-white text-zinc-950 hover:bg-zinc-200"
                    }`}
                  >
                    {savedIds.includes("author-karen-william")
                      ? "Added"
                      : "+ Add"}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* -------------------- COLUMN 4 (RIGHT SIDEBAR — 3 COLS) -------------------- */}
        <div className="flex flex-col gap-4 lg:col-span-3">
          {/* 1. Browse Authors Card */}
          <div className="rounded-3xl bg-[#16161a] p-5">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-base font-bold text-white">Browse Authors</h2>
              <button
                type="button"
                onClick={() => setShowAllAuthorsModal(true)}
                className="rounded-lg p-1 text-zinc-400 transition hover:bg-white/[0.06] hover:text-white"
                aria-label="More authors"
              >
                <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor">
                  <circle cx="5" cy="12" r="2" />
                  <circle cx="12" cy="12" r="2" />
                  <circle cx="19" cy="12" r="2" />
                </svg>
              </button>
            </div>

            <div className="grid grid-cols-3 gap-2 text-center">
              {authors.map((author) => {
                const isSelected = selectedAuthor === author.name;
                return (
                  <button
                    key={author.id}
                    type="button"
                    onClick={() =>
                      setSelectedAuthor(isSelected ? null : author.name)
                    }
                    className={`group flex flex-col items-center rounded-2xl p-2 transition ${
                      isSelected ? "bg-[#23232b]" : "hover:bg-white/[0.04]"
                    }`}
                  >
                    <div className="mb-2 h-14 w-14 overflow-hidden rounded-full bg-[#24242c] p-0.5 transition-transform duration-200 group-hover:scale-105">
                      <img
                        src={author.avatarUrl}
                        alt={author.name}
                        className="h-full w-full rounded-full object-cover"
                      />
                    </div>
                    <span className="line-clamp-1 text-xs font-semibold text-white">
                      {author.name}
                    </span>
                    <span className="text-[11px] text-zinc-400">
                      {author.booksCount}
                    </span>
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={() => setShowAllAuthorsModal(true)}
              className="mt-4 w-full rounded-xl bg-[#7c3aed] py-2.5 text-xs font-semibold text-white shadow-lg shadow-purple-600/20 transition hover:bg-[#6d28d9]"
            >
              Explore All Authors
            </button>
          </div>

          {/* 2. Recent Search Card */}
          <div className="rounded-3xl bg-[#16161a] p-5">
            <div className="mb-3 flex items-center justify-between">
              <h2 className="text-base font-bold text-white">Recent Search</h2>
              <button
                type="button"
                onClick={() => {
                  setRecentSearches([]);
                  setSearchQuery("");
                }}
                className="text-xs font-medium text-zinc-400 transition hover:text-white"
              >
                Clear All
              </button>
            </div>

            {/* Borderless Search Input */}
            <form onSubmit={handleSearchSubmit} className="mb-3">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search title, author, or BK- code..."
                className="w-full rounded-xl bg-[#212127] px-3.5 py-2.5 text-xs text-white placeholder-zinc-500 outline-none transition focus:bg-[#27272f]"
              />
            </form>

            {recentSearches.length > 0 ? (
              <div className="flex flex-wrap gap-2">
                {recentSearches.map((tag, idx) => {
                  const active = searchQuery.toLowerCase() === tag.toLowerCase();
                  return (
                    <button
                      key={`${tag}-${idx}`}
                      type="button"
                      onClick={() => handleSelectSearchTag(tag)}
                      className={`rounded-full px-3 py-1.5 text-[11px] font-medium transition ${
                        active
                          ? "bg-[#7c3aed] text-white"
                          : "bg-[#232329] text-zinc-300 hover:bg-[#2d2d35] hover:text-white"
                      }`}
                    >
                      {tag}
                    </button>
                  );
                })}
              </div>
            ) : (
              <p className="text-xs text-zinc-500">No recent searches.</p>
            )}
          </div>

          {/* 3. Menu Card (Clean SVG Icons, Zero Emojis) */}
          <div className="flex-1 rounded-3xl bg-[#16161a] p-5">
            <div className="mb-3.5 flex items-center justify-between">
              <h2 className="text-base font-bold text-white">Menu</h2>
              <span className="text-zinc-400">
                <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor">
                  <circle cx="5" cy="12" r="2" />
                  <circle cx="12" cy="12" r="2" />
                  <circle cx="19" cy="12" r="2" />
                </svg>
              </span>
            </div>

            <div className="space-y-2">
              {/* Books Collections */}
              <button
                type="button"
                onClick={() => {
                  setSearchQuery("");
                  setSelectedAuthor(null);
                }}
                className="flex w-full items-center justify-between rounded-2xl p-2 text-left transition hover:bg-white/[0.04]"
              >
                <div className="flex items-center gap-3">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-rose-500/90 text-white">
                    <svg
                      className="h-4 w-4"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"
                      />
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"
                      />
                    </svg>
                  </span>
                  <div>
                    <p className="text-xs font-semibold text-white">
                      Books Collections
                    </p>
                    <p className="text-[11px] text-zinc-400">
                      Curated books across genres
                    </p>
                  </div>
                </div>
                <svg
                  className="h-4 w-4 text-zinc-500"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="m9 18 6-6-6-6"
                  />
                </svg>
              </button>

              {/* Browse Authors */}
              <button
                type="button"
                onClick={() => setShowAllAuthorsModal(true)}
                className="flex w-full items-center justify-between rounded-2xl p-2 text-left transition hover:bg-white/[0.04]"
              >
                <div className="flex items-center gap-3">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-blue-500/90 text-white">
                    <svg
                      className="h-4 w-4"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"
                      />
                      <circle cx="9" cy="7" r="4" />
                    </svg>
                  </span>
                  <div>
                    <p className="text-xs font-semibold text-white">
                      Browse Authors
                    </p>
                    <p className="text-[11px] text-zinc-400">
                      Explore writers and their works
                    </p>
                  </div>
                </div>
                <svg
                  className="h-4 w-4 text-zinc-500"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="m9 18 6-6-6-6"
                  />
                </svg>
              </button>

              {/* Saved Books */}
              <button
                type="button"
                className="flex w-full items-center justify-between rounded-2xl p-2 text-left transition hover:bg-white/[0.04]"
              >
                <div className="flex items-center gap-3">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-amber-500/90 text-white">
                    <svg
                      className="h-4 w-4"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M12 3v12m0 0-4-4m4 4 4-4M4 19h16"
                      />
                    </svg>
                  </span>
                  <div>
                    <p className="text-xs font-semibold text-white">
                      Saved Books{" "}
                      {savedIds.length > 0 && (
                        <span className="ml-1 rounded-full bg-amber-500/20 px-1.5 py-0.5 text-[10px] text-amber-300">
                          {savedIds.length}
                        </span>
                      )}
                    </p>
                    <p className="text-[11px] text-zinc-400">
                      Your bookmarked shelves
                    </p>
                  </div>
                </div>
                <svg
                  className="h-4 w-4 text-zinc-500"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="m9 18 6-6-6-6"
                  />
                </svg>
              </button>

              {/* Back to Landing Page */}
              <Link
                href="/"
                className="flex w-full items-center justify-between rounded-2xl p-2 text-left transition hover:bg-white/[0.04]"
              >
                <div className="flex items-center gap-3">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-emerald-500/90 text-white">
                    <svg
                      className="h-4 w-4"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"
                      />
                      <polyline points="9 22 9 12 15 12 15 22" />
                    </svg>
                  </span>
                  <div>
                    <p className="text-xs font-semibold text-white">
                      Landing Overview
                    </p>
                    <p className="text-[11px] text-zinc-400">
                      Return to main introduction
                    </p>
                  </div>
                </div>
                <svg
                  className="h-4 w-4 text-zinc-500"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="m9 18 6-6-6-6"
                  />
                </svg>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ==================== ALL AUTHORS MODAL (BORDERLESS) ==================== */}
      {showAllAuthorsModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
          onClick={() => setShowAllAuthorsModal(false)}
        >
          <div
            className="w-full max-w-md rounded-3xl bg-[#16161a] p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-4 flex items-center justify-between">
              <h3 className="text-base font-bold text-white">All Authors</h3>
              <button
                type="button"
                onClick={() => setShowAllAuthorsModal(false)}
                className="flex h-7 w-7 items-center justify-center rounded-full bg-white/10 text-zinc-300 hover:bg-white/20"
                aria-label="Close modal"
              >
                <svg
                  className="h-3.5 w-3.5"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M18 6 6 18M6 6l12 12"
                  />
                </svg>
              </button>
            </div>
            <div className="space-y-3">
              {[
                ...authors,
                {
                  id: "karen-william",
                  name: "Karen William",
                  booksCount: "450 Books",
                  avatarUrl:
                    "https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?auto=format&fit=crop&w=300&q=80",
                },
              ].map((author) => (
                <button
                  key={author.id}
                  type="button"
                  onClick={() => {
                    setSelectedAuthor(author.name);
                    setShowAllAuthorsModal(false);
                  }}
                  className="flex w-full items-center justify-between rounded-2xl bg-[#1e1e24] p-3 text-left transition hover:bg-[#25252d]"
                >
                  <div className="flex items-center gap-3">
                    <img
                      src={author.avatarUrl}
                      alt={author.name}
                      className="h-10 w-10 rounded-full object-cover"
                    />
                    <div>
                      <p className="text-xs font-semibold text-white">
                        {author.name}
                      </p>
                      <p className="text-[11px] text-zinc-400">
                        {author.booksCount}
                      </p>
                    </div>
                  </div>
                  <span className="text-xs font-medium text-purple-400">
                    Select
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </main>
  );
}