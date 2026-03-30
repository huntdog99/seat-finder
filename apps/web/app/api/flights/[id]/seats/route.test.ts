import { describe, it, expect } from "vitest";

describe("GET /api/flights/[id]/seats (stub)", () => {
  it("returns 501 Not Implemented", async () => {
    const { GET } = await import("./route");
    const res = await GET();
    expect(res.status).toBe(501);
    const body = await res.json();
    expect(body).toEqual({ error: "Not implemented" });
  });
});
