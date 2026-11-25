"use client";

import Link from "next/link";
import { useState } from "react";

export interface CatalogBookItem {
  id: number;
  kode_barang: string;
  nama_barang: string;
  description: string;
  author?: string;
  rating?: string;
  genre?: string;
  harga: string;
  stok: number;
  coverUrl: string | null;
  accentTone?: "amber" | "crimson" | "slate";
}

interface BookCardProps {
  book: CatalogBookItem;
  variant?: "featured" | "compact";
  showStoreMeta?: boolean;
}

export function StarRatingRow({
  rating = "4.8",
  compact = false,
}: {
  rating?: string;
  compact?: boolean;
}) {
  const numeric = Math.min(5, Math.max(0, parseFloat(rating) || 4.8));
  const fullStars = Math.round(numeric);

  return (
    <div
      className="flex items-center gap-1.5"
      aria-label={`Rated ${numeric.toFixed(1)} out of 5`}
    >
      <div className="flex items-center gap-0.5">
        {[1, 2, 3, 4, 5].map((star) => (
          <svg
            key={star}
            className={`${compact ? "h-3 w-3" : "h-3.5 w-3.5"} ${
              star <= fullStars ? "text-amber-400" : "text-zinc-700"
            }`}
            viewBox="0 0 20 20"
            fill="currentColor"
          >
            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
          </svg>
        ))}
      </div>
      <span
        className={`${compact ? "text-[11px]" : "text-xs"} font-medium text-[#d6d3cb]`}
      >
        {numeric.toFixed(1)}
      </span>
    </div>
  );
}

export default function BookCard({
  book,
  variant = "featured",
}: BookCardProps) {
  const [imgError, setImgError] = useState(false);

  const spineStripeClass =
    book.accentTone === "crimson"
      ? "bg-[#7c3aed]"
      : book.accentTone === "slate"
        ? "bg-[#10b981]"
        : "bg-[#f59e0b]";

  return (
    <Link
      href={`/books/${book.id}`}
      className="group relative flex h-full min-h-0 flex-col justify-between overflow-hidden rounded-3xl bg-[#131316] p-5 transition-colors duration-200 hover:bg-[#17171b]"
    >
      {/* Flat Matte Book Cover (Borderless) */}
      <div className="relative mx-auto flex min-h-0 w-full flex-1 items-center justify-center py-3 pb-3">
        <div
          className={`relative aspect-[2/3] h-full overflow-hidden rounded-xl bg-[#1b1b20] transition-transform duration-200 group-hover:-translate-y-0.5`}
        >
          {book.coverUrl && !imgError ? (
            <img
              src={book.coverUrl}
              alt={book.nama_barang}
              onError={() => setImgError(true)}
              className="h-full w-full object-cover"
            />
          ) : (
            <div className="flex h-full w-full flex-col justify-between bg-[#1b1b20] p-2.5">
              <div className="flex items-center justify-between">
                <span className="h-1.5 w-6 rounded-full bg-[#2b2b33]" />
                <span className="h-1.5 w-1.5 rounded-full bg-[#2b2b33]" />
              </div>
              <div className="space-y-1.5">
                <span className="block h-1.5 w-full rounded-full bg-[#24242b]" />
                <span className="block h-1.5 w-3/4 rounded-full bg-[#24242b]" />
              </div>
              <span className={`h-2 w-full rounded-sm ${spineStripeClass}`} />
            </div>
          )}
        </div>
      </div>

      {/* Minimalist Metadata: Title, Star Rating, Author */}
      <div className="mt-3 shrink-0 space-y-1">
        <h3
          className={`line-clamp-1 font-bold leading-snug tracking-tight text-[#f4f3ef] ${
            variant === "featured" ? "text-base xl:text-lg" : "text-sm xl:text-base"
          }`}
        >
          {book.nama_barang}
        </h3>

        <StarRatingRow
          rating={book.rating}
          compact={variant === "compact"}
        />

        <p className="line-clamp-1 text-xs text-zinc-400">
          {book.author || "Store Edition"}
        </p>
      </div>
    </Link>
  );
}