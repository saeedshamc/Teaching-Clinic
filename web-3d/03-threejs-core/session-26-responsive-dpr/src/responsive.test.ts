import { describe, it, expect, vi } from "vitest";
import { getPixelRatio, isMobile } from "./responsive";

describe("getPixelRatio", () => {
  it("caps at max", () => {
    vi.stubGlobal("window", { devicePixelRatio: 3 });
    expect(getPixelRatio(2)).toBe(2);
  });
  it("returns actual DPR when below max", () => {
    vi.stubGlobal("window", { devicePixelRatio: 1.5 });
    expect(getPixelRatio(2)).toBe(1.5);
  });
});

describe("isMobile", () => {
  it("detects small width", () => {
    vi.stubGlobal("window", { innerWidth: 500 });
    vi.stubGlobal("navigator", { userAgent: "Desktop" });
    expect(isMobile()).toBe(true);
  });
  it("detects mobile user agent", () => {
    vi.stubGlobal("window", { innerWidth: 1920 });
    vi.stubGlobal("navigator", { userAgent: "iPhone" });
    expect(isMobile()).toBe(true);
  });
});
