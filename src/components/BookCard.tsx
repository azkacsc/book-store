"use client";

import Link from "next/link";
import { useState } from "react";
import { formatRupiah } from "@/lib/formatters";

export interface CatalogBookItem {
  id: number;
  kode_barang: string;
  nama_barang: string;
  description: string;
  author?: string;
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

export default function BookCard({
  book,
  variant = "featured",
  showStoreMeta = false,
}: BookCardProps) {
  const [imgError, setImgError] = useState(false);

  const gradientClass =
    book.accentTone === "crimson"
      ? "from-[#4a2b25] via-[#241918] to-[#151518]"
      : book.accentTone === "slate"
        ? "from-[#252834] via-[#191a20] to-[#141417]"
        : "from-[#483729] via-[#231d18] to-[#151518]";

  return (
    <Link
      href={`/books/${book.id}`}
      className={`group relative flex flex-col justify-between overflow-hidden rounded-3xl bg-gradient-to-b ${gradientClass} p-6 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-2xl hover:shadow-black/60`}
    >
      {/* Book Cover */}
      <div
        className={`relative mx-auto flex w-full items-center justify-center ${
          variant === "featured" ? "py-4" : "py-2"
        }`}
      >
        <div
          className={`relative overflow-hidden rounded-xl shadow-[0_18px_35px_rgba(0,0,0,0.65)] transition-transform duration-300 group-hover:scale-[1.03] ${
            variant === "featured" ? "h-56 w-40" : "h-36 w-26"
          }`}
        >
          {book.coverUrl && !imgError ? (
            <img
              src={book.coverUrl}
              alt={book.nama_barang}
              onError={() => setImgError(true)}
              className="h-full w-full object-cover"
            />
          ) : (
            <div className="flex h-full w-full flex-col justify-between bg-gradient-to-br from-amber-900/75 via-stone-900 to-zinc-950 p-3 text-left">
              <span className="text-[9px] font-semibold uppercase tracking-widest text-amber-300/80">
                {book.kode_barang}
              </span>
              <p className="line-clamp-4 text-xs font-bold leading-snug text-white">
                {book.nama_barang}
              </p>
              <span className="text-[9px] text-stone-400">
                {book.author || "BookStore Edition"}
              </span>
            </div>
          )}
        </div>
      </div>

      {/* Clean Typography Metadata */}
      <div className="mt-4 space-y-2">
        {book.author && (
          <p className="text-[11px] font-medium tracking-wide text-stone-300/65">
            {book.author}
          </p>
        )}

        <h3
          className={`font-bold leading-snug tracking-tight text-white ${
            variant === "featured" ? "text-lg sm:text-[19px]" : "text-base"
          }`}
        >
          {book.nama_barang}
        </h3>

        <p className="line-clamp-3 text-xs leading-relaxed text-stone-300/75">
          {book.description}
        </p>

        {showStoreMeta && (
          <div className="flex items-center justify-between pt-3 text-xs">
            <span className="font-semibold text-amber-300">
              {formatRupiah(book.harga)}
            </span>
            <span
              className={`rounded-full px-2.5 py-0.5 text-[11px] font-medium ${
                book.stok > 0
                  ? "bg-emerald-500/15 text-emerald-300"
                  : "bg-rose-500/15 text-rose-300"
              }`}
            >
              {book.stok > 0 ? `${book.stok} in stock` : "Out of stock"}
            </span>
          </div>
        )}
      </div>
    </Link>
  );
}