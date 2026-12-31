import { describe, expect, it } from "vitest";
import { getPanelPlacement, getShortestTarget, wrapIndex } from "@/lib/showcase";

describe("showcase", () => {
  it("wraps positions in both directions", () => {
    expect(wrapIndex(5, 4)).toBe(1);
    expect(wrapIndex(-1, 4)).toBe(3);
  });

  it("turns the shortest way to a panel", () => {
    expect(getShortestTarget(0, 3, 4)).toBe(-1);
    expect(getShortestTarget(4, 1, 4)).toBe(5);
    expect(getShortestTarget(7, 3, 4)).toBe(7);
  });

  it("keeps the front panel flat and undimmed", () => {
    const front = getPanelPlacement(0, 4);
    expect(Number(front.dim)).toBe(0);
    expect(front.transform).toMatch(/rotateY\(-?0\.000deg\)/);
  });
});
