import { NextResponse } from "next/server";
import { posFetch } from "@/lib/pos-server";

export async function POST(request: Request) {
  try {
    const formData = await request.formData();

    const laravelRes = await posFetch("/post-barang", {
      method: "POST",
      body: formData,
    });

    const data = await laravelRes.json();

    if (!laravelRes.ok) {
      return NextResponse.json(
        {
          status: laravelRes.status,
          message: data.message || "Failed to create book",
          errors: data.errors,
        },
        { status: laravelRes.status }
      );
    }

    return NextResponse.json(data, { status: 201 });
  } catch {
    return NextResponse.json(
      { status: 500, message: "Unable to connect to POS API server" },
      { status: 500 }
    );
  }
}