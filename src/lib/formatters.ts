import { Barang } from "@/types/api";

export const BOOK_CODE_PREFIX = "BK-";

export function isBookItem(barang: Barang): boolean {
  return barang.kode_barang.toUpperCase().startsWith(BOOK_CODE_PREFIX);
}

export function formatRupiah(value: string | number): string {
  const num = typeof value === "string" ? parseFloat(value) : value;
  if (Number.isNaN(num)) return "Rp 0";

  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(num);
}

export function getValidBookImageUrl(barang: Barang): string | null {
  if (!barang.gambar || !barang.imgURL) return null;

  try {
    const url = new URL(barang.imgURL);
    const segments = url.pathname.split("/");
    const filename = segments.pop();
    if (!filename) return null;

    url.pathname = [...segments, encodeURIComponent(decodeURIComponent(filename))].join("/");
    return url.toString();
  } catch {
    return null;
  }
}

export function formatDateJakarta(isoDate: string): string {
  const date = new Date(isoDate);
  if (Number.isNaN(date.getTime())) return isoDate;

  return new Intl.DateTimeFormat("en-US", {
    timeZone: "Asia/Jakarta",
    month: "short",
    day: "numeric",
    year: "numeric",
  }).format(date);
}