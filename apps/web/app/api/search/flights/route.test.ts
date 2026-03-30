import { describe, it, expect } from "vitest";

// Smoke test: stub routes return 501 until WP2 implementation.
// These tests ensure stubs are wired — not that business logic is correct.
describe("POST /api/search/flights (stub)", () => {
  it("is defined as a module export", async () => {
    const { POST } = await import("./route");
    expect(typeof POST).toBe("function");
  });

  it("returns 501 Not Implemented", async () => {
    const { POST } = await import("./route");
    const res = await POST();
    expect(res.status).toBe(501);
    const body = await res.json();
    expect(body).toEqual({ error: "Not implemented" });
  });
});
