import { NextResponse } from "next/server";
import { AUTH_COOKIE_NAME, posFetch } from "@/lib/pos-server";

export async function POST() {
  try {
    await posFetch("/logout", { method: "POST" });
  } catch {
    // Still clear local cookie even if Laravel server is unreachable
  }

  const response = NextResponse.json({
    status: 200,
    message: "Signed out successfully",
  });

  response.cookies.delete(AUTH_COOKIE_NAME);
  return response;
}