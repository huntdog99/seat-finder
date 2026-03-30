import { NextResponse } from "next/server";

// POST /api/handoff/validate
// Stub: returns 501 until WP2 implementation.
export async function POST() {
  return NextResponse.json(
    { error: "Not implemented" },
    { status: 501 }
  );
}
