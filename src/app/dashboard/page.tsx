import type { Metadata } from "next";
import Dashboard from "@/components/Dashboard";
import { getAllBooks } from "@/lib/book-services";

export const metadata: Metadata = {
  title: "Catalog — BookStore",
  description: "Browse the live BookStore catalog.",
};

export default async function DashboardPage() {
  const { books, apiError } = await getAllBooks();

  return <Dashboard books={books} apiError={apiError} />;
}