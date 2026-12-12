import { describe, expect, it } from "vitest";

import { matchesRepositoryPattern } from "../src/core/patterns.js";

describe("scope patterns across the state directory rename", () => {
  it("matches a .priozar path against a pattern written for .autoforge", () => {
    expect(
      matchesRepositoryPattern(
        ".priozar/artifacts/registry.json",
        ".autoforge/artifacts/**",
      ),
    ).toBe(true);
  });

  it("matches a .autoforge path against a pattern written for .priozar", () => {
    expect(
      matchesRepositoryPattern(
        ".autoforge/state/work.json",
        ".priozar/state/**",
      ),
    ).toBe(true);
  });

  it("still enforces the rest of the pattern", () => {
    expect(
      matchesRepositoryPattern(
        ".priozar/state/work.json",
        ".autoforge/artifacts/**",
      ),
    ).toBe(false);
  });

  it("does not alias look-alike or nested names", () => {
    expect(
      matchesRepositoryPattern(".priozar-notes/a.md", ".autoforge/**"),
    ).toBe(false);
    expect(matchesRepositoryPattern("src/.priozar/a.md", ".autoforge/**")).toBe(
      false,
    );
  });

  it("leaves ordinary patterns untouched", () => {
    expect(matchesRepositoryPattern("src/a.ts", "src/**")).toBe(true);
    expect(matchesRepositoryPattern("docs/a.md", "src/**")).toBe(false);
  });
});
