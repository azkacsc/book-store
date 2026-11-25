import { NextResponse } from "next/server";
import { posFetch } from "@/lib/pos-server";

interface RouteContext {
  params: Promise<{ id: string }>;
}

export async function PUT(request: Request, context: RouteContext) {
  try {
    const { id } = await context.params;
    const formData = await request.formData();

    // Method spoofing so PHP/Laravel parses multipart/form-data on update
    formData.set("_method", "PUT");

    const laravelRes = await posFetch(`/update-barang/${id}`, {
      method: "POST",
      body: formData,
    });

    const data = await laravelRes.json();

    if (!laravelRes.ok) {
      return NextResponse.json(
        {
          status: laravelRes.status,
          message:
            laravelRes.status === 500
              ? "Book code already exists or server error occurred"
              : data.message || "Failed to update book",
          errors: data.errors,
        },
        { status: laravelRes.status }
      );
    }

    return NextResponse.json(data, { status: 200 });
  } catch {
    return NextResponse.json(
      { status: 500, message: "Unable to connect to POS API server" },
      { status: 500 }
    );
  }
}

export async function DELETE(_request: Request, context: RouteContext) {
  try {
    const { id } = await context.params;

    const laravelRes = await posFetch(`/delete-barang/${id}`, {
      method: "DELETE",
    });

    const data = await laravelRes.json();

    if (!laravelRes.ok) {
      return NextResponse.json(
        {
          status: laravelRes.status,
          message:
            laravelRes.status === 500
              ? "Cannot delete book because it is linked to existing transactions"
              : data.message || "Failed to delete book",
        },
        { status: laravelRes.status }
      );
    }

    return NextResponse.json(data, { status: 200 });
  } catch {
    return NextResponse.json(
      { status: 500, message: "Unable to connect to POS API server" },
      { status: 500 }
    );
  }
}