import { NextResponse } from "next/server";
import { getAllBooks } from "@/lib/book-services";

export async function GET() {
  const { books, apiError } = await getAllBooks();

  if (apiError) {
    return NextResponse.json({ message: apiError }, { status: 502 });
  }

  return NextResponse.json({ data: books }, { status: 200 });
}