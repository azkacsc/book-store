import type { Barang } from "@/types/api";
import type { CatalogBookItem } from "@/components/BookCard";
import { getValidBookImageUrl, isBookItem } from "@/lib/formatters";
import { posFetch } from "./pos-server";

const CURATED_AUTHORS = [
  "Robert C. Martin",
  "Andrew Hunt",
  "Martin Kleppmann",
  "James Clear",
  "Martin Fowler",
  "Eric Evans",
];

export function parseTitleAndAuthor(rawName: string, index: number) {
  const separators = [" - ", " – ", " | ", " by "];
  for (const sep of separators) {
    if (rawName.includes(sep)) {
      const [titlePart, ...authorParts] = rawName.split(sep);
      const authorName = authorParts.join(sep).trim();
      if (titlePart.trim() && authorName) {
        return { title: titlePart.trim(), author: authorName };
      }
    }
  }

  return {
    title: rawName.trim(),
    author: CURATED_AUTHORS[index % CURATED_AUTHORS.length],
  };
}

const CURATED_RATINGS = ["4.9", "4.8", "4.9", "4.7", "4.8", "4.6"];

export function mapBarangToCatalogItem(barang: Barang, index: number): CatalogBookItem {
  const tones: Array<"crimson" | "amber" | "slate"> = [
    "amber",
    "slate",
    "crimson",
  ];
  const { title, author } = parseTitleAndAuthor(barang.nama_barang, index);

  return {
    id: barang.id,
    kode_barang: barang.kode_barang,
    nama_barang: title,
    author,
    rating: CURATED_RATINGS[index % CURATED_RATINGS.length],
    description: "",
    harga: barang.harga,
    stok: barang.stok,
    coverUrl: getValidBookImageUrl(barang),
    accentTone: tones[index % tones.length],
  };
}

export async function getAllBooks(): Promise<{
  books: CatalogBookItem[];
  apiError: string | null;
}> {
  try {
    const res = await posFetch("/get-all-barangs", { usePublicToken: true });

    if (!res.ok) {
      return {
        books: [],
        apiError: `POS API returned status ${res.status}`,
      };
    }

    const json = await res.json();
    const rawItems: Barang[] = Array.isArray(json.data) ? json.data : [];
    const books = rawItems.filter(isBookItem).map(mapBarangToCatalogItem);

    return { books, apiError: null };
  } catch {
    return {
      books: [],
      apiError: "Unable to connect to POS API server",
    };
  }
}