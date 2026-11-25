import { NextResponse } from "next/server";
import { AUTH_COOKIE_NAME } from "@/lib/pos-server";

const BASE_URL = process.env.POS_API_BASE_URL || "http://127.0.0.1:8000/api";

export async function POST(request: Request) {
  try {
    const body = await request.json();

    const laravelRes = await fetch(`${BASE_URL}/login`, {
      method: "POST",
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
      },
      body: JSON.stringify(body),
    });

    const data = await laravelRes.json();

    if (!laravelRes.ok) {
      return NextResponse.json(
        {
          status: laravelRes.status,
          message:
            laravelRes.status === 401
              ? "Invalid email or password"
              : "Validation failed",
          errors: data.errors,
        },
        { status: laravelRes.status }
      );
    }

    const response = NextResponse.json({
      status: 200,
      message: "Signed in successfully",
    });

    response.cookies.set(AUTH_COOKIE_NAME, data.access_token, {
      httpOnly: true,
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
      path: "/",
      maxAge: 60 * 60 * 24 * 7, // 7 days
    });

    return response;
  } catch {
    return NextResponse.json(
      { status: 500, message: "Unable to connect to POS API server" },
      { status: 500 }
    );
  }
}