import type { Metadata } from "next";
import AuthForm from "@/components/AuthForm";

export const metadata: Metadata = {
  title: "Sign In — BookStore",
  description: "Sign in to your BookStore account.",
};

export default function LoginPage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-[#08080a] px-4 py-12">
      <AuthForm />
    </main>
  );
}
