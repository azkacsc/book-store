import type { Metadata } from "next";
import Landing from "@/components/Landing";

export const metadata: Metadata = {
  title: "BookStore — Digital Shelves Organised",
  description: "Digital Shelves Organised — Like a Physical Library.",
};

export default function HomePage() {
  return <Landing />;
}