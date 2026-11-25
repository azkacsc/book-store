import type { Metadata } from "next";
import BookCatalogClient from "@/components/BookCatalogClient";
import type {
  AuthorItem,
  GenreCardItem,
} from "@/components/BookCatalogClient";
import type { CatalogBookItem } from "@/components/BookCard";

export const metadata: Metadata = {
  title: "Catalog — BookStore",
  description: "Browse the BookStore catalog.",
};

// ---------------------------------------------------------------------------
// Data statis sementara. Ganti isi konstanta di bawah dengan hasil fetch dari
// POS API kalau endpoint-nya sudah siap.
// ---------------------------------------------------------------------------

const FEATURED_MONSTERS_BOOK: CatalogBookItem = {
  id: 1,
  kode_barang: "BK-MON-001",
  nama_barang: "Monsters",
  description:
    "A quiet town, a family secret, and something in the cellar that has been waiting a long time to be fed.",
  author: "Sarah Wilson",
  genre: "Horror",
  harga: "129000",
  stok: 12,
  coverUrl: null,
  accentTone: "crimson",
};

const FEATURED_HARRY_POTTER_BOOK: CatalogBookItem = {
  id: 2,
  kode_barang: "BK-HP-006",
  nama_barang: "Harry Potter and the Half-Blood Prince",
  description:
    "The sixth year at Hogwarts, a borrowed textbook full of dangerous marginalia, and a memory worth more than any spell.",
  author: "J.K. Rowling",
  genre: "Fantasy",
  harga: "215000",
  stok: 8,
  coverUrl: null,
  accentTone: "amber",
};

const GENRES: GenreCardItem[] = [
  {
    id: "genre-science-fiction",
    title: "Science Fiction",
    description:
      "Distant worlds, hard engineering, and the futures still worth arguing about.",
    imageUrl:
      "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: "genre-fantasy",
    title: "Fantasy & Magic",
    description:
      "Maps in the front matter, a debt in the back, and something older than the kingdom.",
    imageUrl:
      "https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=1200&q=80",
  },
];

const AUTHORS: AuthorItem[] = [
  {
    id: "author-stephen-king",
    name: "Stephen King",
    booksCount: "64 Books",
    avatarUrl:
      "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=300&q=80",
  },
  {
    id: "author-shirley-jackson",
    name: "Shirley Jackson",
    booksCount: "18 Books",
    avatarUrl:
      "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=300&q=80",
  },
  {
    id: "author-ursula-le-guin",
    name: "Ursula K. Le Guin",
    booksCount: "41 Books",
    avatarUrl:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=300&q=80",
  },
  {
    id: "author-rl-stine",
    name: "R.L. Stine",
    booksCount: "330 Books",
    avatarUrl:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=300&q=80",
  },
  {
    id: "author-tana-french",
    name: "Tana French",
    booksCount: "9 Books",
    avatarUrl:
      "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80",
  },
  {
    id: "author-neil-gaiman",
    name: "Neil Gaiman",
    booksCount: "52 Books",
    avatarUrl:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=300&q=80",
  },
];

const INITIAL_SEARCHES = [
  "Crime & Mystery",
  "Fantasy",
  "Goosebumps",
  "Harry Potter",
];

export default function DashboardPage() {
  return (
    <BookCatalogClient
      featuredMonstersBook={FEATURED_MONSTERS_BOOK}
      featuredHarryPotterBook={FEATURED_HARRY_POTTER_BOOK}
      genres={GENRES}
      authors={AUTHORS}
      initialSearches={INITIAL_SEARCHES}
    />
  );
}
