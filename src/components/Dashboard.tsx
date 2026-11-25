"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import BookCard, {
  CatalogBookItem,
  StarRatingRow,
} from "@/components/BookCard";

interface DashboardProps {
  books: CatalogBookItem[];
  apiError?: string | null;
}

export default function Dashboard({ books, apiError }: DashboardProps) {
  const [savedIds, setSavedIds] = useState<number[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedBookId, setSelectedBookId] = useState<number | null>(null);
  const [showAllBooksModal, setShowAllBooksModal] = useState(false);
  const [customSearches, setCustomSearches] = useState<string[]>([]);
  const [clearedTags, setClearedTags] = useState(false);

  const toggleSaveBook = (id: number) => {
    setSavedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const featuredAuthors = useMemo(() => {
    const map = new Map<
      string,
      { name: string; count: number; book: CatalogBookItem }
    >();

    for (const book of books) {
      const authorName = (book.author || "Store Edition").trim();
      const existing = map.get(authorName);
      if (existing) {
        existing.count += 1;
      } else {
        map.set(authorName, { name: authorName, count: 1, book });
      }
    }

    return Array.from(map.values()).slice(0, 3);
  }, [books]);

  const quickTags = useMemo(() => {
    const dynamicTags = books.slice(0, 4).map((b) => b.nama_barang);
    return Array.from(new Set([...customSearches, ...dynamicTags])).slice(0, 5);
  }, [books, customSearches]);

  const visibleTags = clearedTags ? customSearches : quickTags;

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = searchQuery.trim();
    if (!trimmed) return;
    setClearedTags(false);
    setCustomSearches((prev) =>
      prev.includes(trimmed) ? prev : [trimmed, ...prev.slice(0, 4)]
    );
  };

  const filteredBooks = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return books.filter((book) => {
      if (selectedBookId !== null && book.id !== selectedBookId) {
        return false;
      }
      if (!query) return true;

      return (
        book.nama_barang.toLowerCase().includes(query) ||
        (book.author && book.author.toLowerCase().includes(query))
      );
    });
  }, [books, searchQuery, selectedBookId]);

  const displayBooks = useMemo(() => {
    if (books.length === 0) return [];
    const base = filteredBooks.length > 0 ? filteredBooks : books;
    const remaining = books.filter((b) => !base.some((f) => f.id === b.id));
    const ordered = [...base, ...remaining];

    return Array.from({ length: 6 }, (_, idx) => ordered[idx % ordered.length]);
  }, [books, filteredBooks]);

  const slot1Featured = displayBooks[0];
  const slot2LeftMid = displayBooks[1];
  const slot3CenterTop = displayBooks[2];
  const slot4CenterBottom = displayBooks[3];
  const slot5Spotlight = displayBooks[4];
  const slot6BottomRight = displayBooks[5];

  const resetFilters = () => {
    setSearchQuery("");
    setSelectedBookId(null);
  };

  return (
    <main className="flex min-h-screen w-full max-w-none flex-col justify-center bg-[#0b0b0d] px-6 py-5 text-[#f4f3ef] lg:h-screen lg:overflow-hidden xl:px-10">
      {/* ==================== BORDERLESS MATTE 4-COLUMN BENTO GRID ==================== */}
      <section className="grid h-full w-full grid-cols-1 gap-4 lg:grid-cols-12">
        {/* -------------------- COLUMN 1 (LEFT — 3 COLS) -------------------- */}
        <div className="flex flex-col gap-4 lg:col-span-3 lg:min-h-0">
          {/* 1. Top-Left Featured Book Card */}
          <div className="flex-[1.45] lg:min-h-0">
            {slot1Featured ? (
              <BookCard book={slot1Featured} variant="featured" />
            ) : (
              <div className="flex h-full flex-col items-center justify-center rounded-3xl bg-[#131316] p-6 text-center">
                <p className="text-sm font-bold text-[#f4f3ef]">
                  {apiError ? "POS API Disconnected" : "No Books Available"}
                </p>
                <Link
                  href="/admin"
                  className="mt-4 rounded-full bg-[#7c3aed] px-4 py-2 text-xs font-semibold text-white transition hover:bg-[#6d28d9]"
                >
                  Open Inventory
                </Link>
              </div>
            )}
          </div>

          {/* 2. Middle-Left Book Card */}
          <div className="flex flex-1 flex-col justify-between rounded-3xl bg-[#131316] p-5 transition-colors hover:bg-[#17171b] lg:min-h-0">
            <div className="flex items-center gap-2">
              <span className="h-1.5 w-6 rounded-full bg-[#f59e0b]" />
              <span className="h-1.5 w-3 rounded-full bg-[#24242a]" />
            </div>

            <div className="space-y-1.5">
              <Link
                href={slot2LeftMid ? `/books/${slot2LeftMid.id}` : "/dashboard"}
                className="block"
              >
                <h3 className="line-clamp-1 text-base font-bold text-[#f4f3ef] hover:underline xl:text-lg">
                  {slot2LeftMid ? slot2LeftMid.nama_barang : "Catalog Shelf"}
                </h3>
              </Link>
              <div className="flex items-end justify-between gap-3">
                <div className="min-w-0 space-y-1">
                  <StarRatingRow rating={slot2LeftMid?.rating} compact />
                  <p className="truncate text-xs text-zinc-400">
                    {slot2LeftMid?.author || "Store Edition"}
                  </p>
                </div>
                {slot2LeftMid && (
                  <button
                    type="button"
                    onClick={() => toggleSaveBook(slot2LeftMid.id)}
                    className={`shrink-0 rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                      savedIds.includes(slot2LeftMid.id)
                        ? "bg-[#7c3aed] text-white"
                        : "bg-[#f4f3ef] text-zinc-950 hover:bg-white"
                    }`}
                  >
                    {savedIds.includes(slot2LeftMid.id) ? "Added" : "+ Add"}
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* 3. Bottom-Left Editorial Quote Card */}
          <div className="flex shrink-0 flex-col items-center justify-center rounded-3xl bg-[#131316] px-5 py-4 text-center xl:py-5">
            <div className="mb-2.5 flex h-8 w-8 items-center justify-center rounded-full bg-[#7c3aed] text-white">
              <svg
                className="h-3.5 w-3.5"
                viewBox="0 0 24 24"
                fill="currentColor"
                aria-hidden="true"
              >
                <path d="M9.983 3v7.391c0 5.704-3.731 9.57-8.983 10.609l-.995-2.151c2.432-.917 3.995-3.638 3.995-5.849h-4v-10h9.983zm14.017 0v7.391c0 5.704-3.748 9.571-9 10.609l-.996-2.151c2.433-.917 3.996-3.638 3.996-5.849h-3.983v-10h9.983z" />
              </svg>
            </div>
            <p className="line-clamp-3 text-xs leading-relaxed text-[#d6d3cb]">
              “Digital Shelves Organised — Like a Physical Library. Clear
              writing, strong message, and deeply enjoyable.”
            </p>
            <div
              className="mt-2.5 flex items-center gap-1 text-amber-400"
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
        <div className="flex flex-col gap-4 lg:col-span-6 lg:min-h-0">
          {/* Top-Center Wide Hero Banner */}
          <div className="relative flex shrink-0 flex-col justify-between overflow-hidden rounded-3xl bg-[#131316] p-5 sm:flex-row sm:items-center sm:px-7 sm:py-5 lg:h-[175px] xl:h-[195px]">
            <div className="relative z-10 max-w-[300px] space-y-3">
              <div>
                <h1 className="text-xl font-bold leading-tight tracking-tight text-[#f4f3ef] sm:text-2xl xl:text-[27px]">
                  Curated store book collection.
                </h1>
                <span className="mt-1.5 block h-1 w-24 rounded-full bg-[#7c3aed]" />
              </div>
              <div>
                <button
                  type="button"
                  onClick={() => setShowAllBooksModal(true)}
                  className="inline-flex items-center gap-3 rounded-full bg-[#f4f3ef] py-1.5 pl-4 pr-1.5 text-xs font-semibold text-zinc-950 transition hover:bg-white"
                >
                  <span>Explore Books</span>
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-zinc-950 text-[#f4f3ef]">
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

            {/* Dynamic Fanned Flat Book Covers */}
            <div className="relative mt-5 flex h-32 items-center justify-end sm:mt-0 sm:w-[48%] xl:h-36">
              {books.slice(0, 3).map((book, idx) => {
                const tiltClasses = [
                  "-rotate-6 h-28 w-20 xl:h-32 xl:w-22",
                  "z-10 -ml-4 rotate-3 h-32 w-24 xl:h-36 xl:w-26",
                  "-ml-3 rotate-6 h-28 w-20 xl:h-32 xl:w-22",
                ];
                const stripeColors = [
                  "bg-[#f59e0b]",
                  "bg-[#7c3aed]",
                  "bg-[#10b981]",
                ];
                return (
                  <Link
                    key={book.id}
                    href={`/books/${book.id}`}
                    className={`relative overflow-hidden rounded-xl bg-[#1b1b20] transition-transform hover:-translate-y-1 ${tiltClasses[idx]}`}
                  >
                    {book.coverUrl ? (
                      <img
                        src={book.coverUrl}
                        alt={book.nama_barang}
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <div className="flex h-full w-full flex-col justify-between p-2">
                        <span className="h-1 w-5 rounded-full bg-[#2b2b33]" />
                        <span
                          className={`h-2 w-full rounded-sm ${stripeColors[idx]}`}
                        />
                      </div>
                    )}
                  </Link>
                );
              })}
            </div>
          </div>

          {/* Center 2x2 Sub-Grid */}
          <div className="grid flex-1 grid-cols-1 gap-4 sm:grid-cols-2 lg:min-h-0">
            {/* Sub-Column A */}
            <div className="flex flex-col gap-4 lg:min-h-0">
              {/* Top-Left Center Card */}
              <div className="flex flex-[0.85] flex-col justify-between rounded-3xl bg-[#131316] p-5 transition-colors hover:bg-[#17171b] lg:min-h-0">
                <div className="flex items-center gap-2">
                  <span className="h-1.5 w-6 rounded-full bg-[#7c3aed]" />
                  <span className="h-1.5 w-3 rounded-full bg-[#24242a]" />
                </div>

                <div className="space-y-1.5">
                  <Link
                    href={
                      slot3CenterTop ? `/books/${slot3CenterTop.id}` : "/dashboard"
                    }
                    className="block"
                  >
                    <h3 className="line-clamp-1 text-base font-bold text-[#f4f3ef] hover:underline xl:text-lg">
                      {slot3CenterTop ? slot3CenterTop.nama_barang : "Featured"}
                    </h3>
                  </Link>
                  <div className="flex items-end justify-between gap-3">
                    <div className="min-w-0 space-y-1">
                      <StarRatingRow rating={slot3CenterTop?.rating} compact />
                      <p className="truncate text-xs text-zinc-400">
                        {slot3CenterTop?.author || "Store Edition"}
                      </p>
                    </div>
                    {slot3CenterTop && (
                      <button
                        type="button"
                        onClick={() => toggleSaveBook(slot3CenterTop.id)}
                        className={`shrink-0 rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                          savedIds.includes(slot3CenterTop.id)
                            ? "bg-[#7c3aed] text-white"
                            : "bg-[#f4f3ef] text-zinc-950 hover:bg-white"
                        }`}
                      >
                        {savedIds.includes(slot3CenterTop.id)
                          ? "Added"
                          : "+ Add"}
                      </button>
                    )}
                  </div>
                </div>
              </div>

              {/* Bottom-Left Center BookCard */}
              <div className="flex-[1.15] lg:min-h-0">
                {slot4CenterBottom ? (
                  <BookCard book={slot4CenterBottom} variant="compact" />
                ) : (
                  <div className="flex h-full flex-col justify-end rounded-3xl bg-[#131316] p-5">
                    <h3 className="text-sm font-bold text-[#f4f3ef]">
                      Catalog Edition
                    </h3>
                  </div>
                )}
              </div>
            </div>

            {/* Sub-Column B */}
            <div className="flex flex-col gap-4 lg:min-h-0">
              {/* Top-Right Center Spotlight Card */}
              {slot5Spotlight ? (
                <Link
                  href={`/books/${slot5Spotlight.id}`}
                  className="group flex flex-[1.35] flex-col justify-between rounded-3xl bg-[#131316] p-5 transition-colors hover:bg-[#17171b] lg:min-h-0"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="h-1.5 w-6 rounded-full bg-[#10b981]" />
                      <span className="h-1.5 w-3 rounded-full bg-[#24242a]" />
                    </div>
                    <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#1b1b20] text-zinc-400 transition group-hover:bg-[#24242b] group-hover:text-[#f4f3ef]">
                      <svg
                        className="h-3.5 w-3.5"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M7 17 17 7M7 7h10v10"
                        />
                      </svg>
                    </span>
                  </div>

                  <div className="space-y-1.5">
                    <h3 className="line-clamp-2 text-base font-bold leading-snug text-[#f4f3ef] xl:text-lg">
                      {slot5Spotlight.nama_barang}
                    </h3>
                    <StarRatingRow rating={slot5Spotlight.rating} />
                    <p className="line-clamp-1 text-xs text-zinc-400">
                      {slot5Spotlight.author || "Store Edition"}
                    </p>
                  </div>
                </Link>
              ) : (
                <div className="flex flex-[1.35] flex-col justify-end rounded-3xl bg-[#131316] p-5 lg:min-h-0">
                  <h3 className="text-base font-bold text-[#f4f3ef]">
                    Spotlight Edition
                  </h3>
                </div>
              )}

              {/* Bottom-Right Center Card */}
              <div className="flex flex-[0.65] flex-col justify-end rounded-3xl bg-[#131316] p-5 transition-colors hover:bg-[#17171b] lg:min-h-0">
                <div className="flex items-end justify-between gap-3">
                  <Link
                    href={
                      slot6BottomRight
                        ? `/books/${slot6BottomRight.id}`
                        : "/dashboard"
                    }
                    className="min-w-0 flex-1 space-y-1"
                  >
                    <h3 className="truncate text-base font-bold text-[#f4f3ef] hover:underline">
                      {slot6BottomRight
                        ? slot6BottomRight.nama_barang
                        : "Store Edition"}
                    </h3>
                    <StarRatingRow rating={slot6BottomRight?.rating} compact />
                    <p className="truncate text-xs text-zinc-400">
                      {slot6BottomRight?.author || "Store Edition"}
                    </p>
                  </Link>
                  {slot6BottomRight && (
                    <button
                      type="button"
                      onClick={() => toggleSaveBook(slot6BottomRight.id)}
                      className={`shrink-0 rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                        savedIds.includes(slot6BottomRight.id)
                          ? "bg-[#7c3aed] text-white"
                          : "bg-[#f4f3ef] text-zinc-950 hover:bg-white"
                      }`}
                    >
                      {savedIds.includes(slot6BottomRight.id)
                        ? "Added"
                        : "+ Add"}
                    </button>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* -------------------- COLUMN 4 (RIGHT SIDEBAR — 3 COLS) -------------------- */}
        <div className="flex flex-col gap-4 lg:col-span-3 lg:min-h-0">
          {/* 1. Browse Authors Card */}
          <div className="shrink-0 rounded-3xl bg-[#131316] p-4 xl:p-5">
            <div className="mb-3 flex items-center justify-between">
              <h2 className="text-sm font-bold text-[#f4f3ef] xl:text-base">
                Browse Authors
              </h2>
              <button
                type="button"
                onClick={() => setShowAllBooksModal(true)}
                className="rounded-lg p-1 text-zinc-400 transition hover:bg-[#1b1b20] hover:text-[#f4f3ef]"
                aria-label="View all authors and books"
              >
                <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor">
                  <circle cx="5" cy="12" r="2" />
                  <circle cx="12" cy="12" r="2" />
                  <circle cx="19" cy="12" r="2" />
                </svg>
              </button>
            </div>

            {featuredAuthors.length > 0 ? (
              <div className="grid grid-cols-3 gap-2 text-center">
                {featuredAuthors.map((authorItem) => {
                  const isSelected =
                    searchQuery.toLowerCase() === authorItem.name.toLowerCase();
                  const initials = authorItem.name
                    .split(" ")
                    .map((w) => w[0])
                    .slice(0, 2)
                    .join("")
                    .toUpperCase();

                  return (
                    <button
                      key={authorItem.name}
                      type="button"
                      onClick={() => {
                        setSelectedBookId(null);
                        setSearchQuery(isSelected ? "" : authorItem.name);
                      }}
                      className={`group flex flex-col items-center rounded-2xl p-1.5 transition ${
                        isSelected ? "bg-[#1f1f26]" : "hover:bg-[#19191e]"
                      }`}
                    >
                      <div className="mb-1.5 flex h-12 w-12 items-center justify-center overflow-hidden rounded-full bg-[#1b1b20] transition-transform duration-200 group-hover:scale-105 xl:h-14 xl:w-14">
                        {authorItem.book.coverUrl ? (
                          <img
                            src={authorItem.book.coverUrl}
                            alt={authorItem.name}
                            className="h-full w-full object-cover"
                          />
                        ) : (
                          <span className="text-xs font-semibold tracking-wider text-[#f4f3ef]">
                            {initials}
                          </span>
                        )}
                      </div>
                      <span className="line-clamp-1 text-xs font-semibold text-[#f4f3ef]">
                        {authorItem.name}
                      </span>
                      <span className="text-[10px] text-zinc-400">
                        {authorItem.count}{" "}
                        {authorItem.count === 1 ? "book" : "books"}
                      </span>
                    </button>
                  );
                })}
              </div>
            ) : (
              <p className="py-3 text-center text-xs text-zinc-500">
                No authors available yet.
              </p>
            )}

            <button
              type="button"
              onClick={() => setShowAllBooksModal(true)}
              className="mt-3 w-full rounded-full bg-[#7c3aed] py-2 text-xs font-semibold text-white transition hover:bg-[#6d28d9]"
            >
              Explore All Authors
            </button>
          </div>

          {/* 2. Recent Search Card */}
          <div className="shrink-0 rounded-3xl bg-[#131316] p-4 xl:p-5">
            <div className="mb-2.5 flex items-center justify-between">
              <h2 className="text-sm font-bold text-[#f4f3ef] xl:text-base">
                Recent Search
              </h2>
              <button
                type="button"
                onClick={() => {
                  setClearedTags(true);
                  setCustomSearches([]);
                  resetFilters();
                }}
                className="text-xs font-medium text-zinc-400 transition hover:text-[#f4f3ef]"
              >
                Clear All
              </button>
            </div>

            <form onSubmit={handleSearchSubmit} className="mb-2.5">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search title or author..."
                className="w-full rounded-xl bg-[#1b1b20] px-3.5 py-2 text-xs text-[#f4f3ef] placeholder-zinc-500 outline-none transition focus:bg-[#222228]"
              />
            </form>

            {visibleTags.length > 0 ? (
              <div className="flex flex-wrap gap-1.5">
                {visibleTags.map((tag, idx) => {
                  const active = searchQuery.toLowerCase() === tag.toLowerCase();
                  return (
                    <button
                      key={`${tag}-${idx}`}
                      type="button"
                      onClick={() => {
                        setSelectedBookId(null);
                        setSearchQuery(active ? "" : tag);
                      }}
                      className={`max-w-[140px] truncate rounded-full px-3 py-1 text-[11px] font-medium transition ${
                        active
                          ? "bg-[#7c3aed] text-white"
                          : "bg-[#1b1b20] text-[#d6d3cb] hover:bg-[#232329] hover:text-white"
                      }`}
                    >
                      {tag}
                    </button>
                  );
                })}
              </div>
            ) : (
              <p className="text-xs text-zinc-500">Type above to filter books.</p>
            )}
          </div>

          {/* 3. Menu Card */}
          <div className="flex flex-1 flex-col rounded-3xl bg-[#131316] p-4 xl:p-5 lg:min-h-0">
            <div className="mb-3 flex items-center">
              <h2 className="text-sm font-bold text-[#f4f3ef] xl:text-base">
                Menu
              </h2>
              {(searchQuery || selectedBookId !== null) && (
                <button
                  type="button"
                  onClick={resetFilters}
                  className="text-[11px] font-medium text-[#7c3aed] hover:underline"
                >
                  Reset Filter
                </button>
              )}
            </div>

            <div className="space-y-1">
              <button
                type="button"
                onClick={resetFilters}
                className="flex w-full items-center justify-between rounded-2xl p-1.5 text-left transition hover:bg-[#19191e]"
              >
                <div className="flex items-center gap-3">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-rose-500 text-white">
                    <svg
                      className="h-3.5 w-3.5"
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
                    <p className="text-xs font-semibold text-[#f4f3ef]">
                      Books Collections
                    </p>
                    <p className="text-[10px] text-zinc-400">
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

              <button
                type="button"
                onClick={() => setShowAllBooksModal(true)}
                className="flex w-full items-center justify-between rounded-2xl p-1.5 text-left transition hover:bg-[#19191e]"
              >
                <div className="flex items-center gap-3">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#7c3aed] text-white">
                    <svg
                      className="h-3.5 w-3.5"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                    >
                      <circle cx="11" cy="11" r="8" />
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="m21 21-4.3-4.3"
                      />
                    </svg>
                  </span>
                  <div>
                    <p className="text-xs font-semibold text-[#f4f3ef]">
                      Browse Authors
                    </p>
                    <p className="text-[10px] text-zinc-400">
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

              <Link
                href="/admin"
                className="flex w-full items-center justify-between rounded-2xl p-1.5 text-left transition hover:bg-[#19191e]"
              >
                <div className="flex items-center gap-3">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#f59e0b] text-white">
                    <svg
                      className="h-3.5 w-3.5"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                    >
                      <rect x="3" y="3" width="7" height="7" rx="1" />
                      <rect x="14" y="3" width="7" height="7" rx="1" />
                      <rect x="3" y="14" width="7" height="7" rx="1" />
                      <rect x="14" y="14" width="7" height="7" rx="1" />
                    </svg>
                  </span>
                  <div>
                    <p className="text-xs font-semibold text-[#f4f3ef]">
                      Saved Books
                    </p>
                    <p className="text-[10px] text-zinc-400">
                      {savedIds.length > 0
                        ? `${savedIds.length} saved store ${savedIds.length === 1 ? "book" : "books"}`
                        : "Your saved store books"}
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

              <Link
                href="/"
                className="flex w-full items-center justify-between rounded-2xl p-1.5 text-left transition hover:bg-[#19191e]"
              >
                <div className="flex items-center gap-3">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#10b981] text-white">
                    <svg
                      className="h-3.5 w-3.5"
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
                    <p className="text-xs font-semibold text-[#f4f3ef]">
                      Landing Overview
                    </p>
                    <p className="text-[10px] text-zinc-400">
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

      {/* ==================== ALL LIVE BOOKS MODAL ==================== */}
      {showAllBooksModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4"
          onClick={() => setShowAllBooksModal(false)}
        >
          <div
            className="w-full max-w-lg rounded-3xl bg-[#131316] p-6"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-4 flex items-center justify-between">
              <div>
                <h3 className="text-base font-bold text-[#f4f3ef]">
                  All Catalog Books
                </h3>
                <p className="text-[11px] text-zinc-400">
                  Browse the full store collection
                </p>
              </div>
              <button
                type="button"
                onClick={() => setShowAllBooksModal(false)}
                className="flex h-7 w-7 items-center justify-center rounded-full bg-[#1f1f26] text-zinc-300 hover:bg-[#292932]"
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

            {books.length > 0 ? (
              <div className="max-h-[60vh] space-y-2.5 overflow-y-auto pr-1">
                {books.map((book) => (
                  <div
                    key={book.id}
                    className="flex items-center justify-between gap-3 rounded-2xl bg-[#18181c] p-3"
                  >
                    <div className="flex min-w-0 items-center gap-3">
                      <div className="h-12 w-9 shrink-0 overflow-hidden rounded-lg bg-[#222228]">
                        {book.coverUrl && (
                          <img
                            src={book.coverUrl}
                            alt={book.nama_barang}
                            className="h-full w-full object-cover"
                          />
                        )}
                      </div>
                      <div className="min-w-0 space-y-0.5">
                        <p className="truncate text-xs font-semibold text-[#f4f3ef]">
                          {book.nama_barang}
                        </p>
                        <StarRatingRow rating={book.rating} compact />
                        <p className="truncate text-[11px] text-zinc-400">
                          {book.author || "Store Edition"}
                        </p>
                      </div>
                    </div>

                    <div className="flex shrink-0 items-center gap-2">
                      <button
                        type="button"
                        onClick={() => {
                          setSelectedBookId(book.id);
                          setShowAllBooksModal(false);
                        }}
                        className="rounded-full bg-[#24242b] px-3 py-1 text-[11px] font-medium text-[#f4f3ef] transition hover:bg-[#2f2f38]"
                      >
                        Focus
                      </button>
                      <Link
                        href={`/books/${book.id}`}
                        className="rounded-full bg-[#7c3aed] px-3 py-1 text-[11px] font-semibold text-white transition hover:bg-[#6d28d9]"
                      >
                        Detail
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="rounded-2xl bg-[#18181c] p-6 text-center">
                <p className="text-xs text-zinc-400">
                  No books returned from the API yet.
                </p>
              </div>
            )}
          </div>
        </div>
      )}
    </main>
  );
}