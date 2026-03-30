import { describe, it, expect } from "vitest";

describe("POST /api/handoff/validate (stub)", () => {
  it("returns 501 Not Implemented", async () => {
    const { POST } = await import("./route");
    const res = await POST();
    expect(res.status).toBe(501);
    const body = await res.json();
    expect(body).toEqual({ error: "Not implemented" });
  });
});
