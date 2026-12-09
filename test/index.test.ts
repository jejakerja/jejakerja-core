import { describe, expect, it } from "vitest";
import { CORE_PACKAGE } from "../src/index";

describe("package entry", () => {
  it("exposes the package name", () => {
    expect(CORE_PACKAGE).toBe("@jejakerja/core");
  });
});
