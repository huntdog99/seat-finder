import { NextResponse } from "next/server";

// GET /api/flights/[id]/seats
// Stub: returns 501 until WP2 implementation.
export async function GET() {
  return NextResponse.json(
    { error: "Not implemented" },
    { status: 501 }
  );
}
