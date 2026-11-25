import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "BookStore — Curated Books & Collections",
  description: "Explore curated books, genres, and authors.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body
        suppressHydrationWarning
        className={`${geistSans.variable} ${geistMono.variable} min-h-screen bg-[#08080a] text-zinc-100 antialiased`}
      >
        {/* Slot Header / Navbar nanti diselipkan di atas {children} */}
        {children}
        {/* Slot Footer nanti diselipkan di bawah {children} */}
      </body>
    </html>
  );
}