import { describe, expect, it } from "vitest";
import { PROJECTS, PROJECT_TYPES, getUsedProjectTypes } from "@/lib/projects";

describe("PROJECTS", () => {
  it("shows Kollywood Games first with its live links", () => {
    expect(PROJECTS[0].slug).toBe("kollywood-games");
    expect(PROJECTS[0].liveUrl).toBe("https://kollywoodgames.com/");
    expect(PROJECTS[0].storeUrl).toContain("id=com.kollywoodgames.app");
  });
});

describe("getUsedProjectTypes", () => {
  it("returns only the types that have at least one project", () => {
    const used = getUsedProjectTypes(PROJECT_TYPES, PROJECTS);

    expect(used.length).toBeGreaterThan(0);
    used.forEach((type) => {
      expect(PROJECTS.some((project) => project.type === type.key)).toBe(true);
    });
  });

  it("returns no types when there are no projects", () => {
    expect(getUsedProjectTypes(PROJECT_TYPES, [])).toEqual([]);
  });
});
