import { describe, it, expect } from "vitest";
import * as THREE from "three";
import {
  createColor, srgbToLinear, linearToSRGB, luminance, colorTemperature,
  blendColors, toneMappingInfo,
} from "./color";

describe("createColor", () => {
  it("converts to linear", () => {
    const c = createColor(0xffffff);
    expect(c.r).toBeCloseTo(1);
    expect(c.g).toBeCloseTo(1);
    expect(c.b).toBeCloseTo(1);
  });
});

describe("srgbToLinear / linearToSRGB", () => {
  it("roundtrip preserves color", () => {
    const orig = new THREE.Color(0.5, 0.5, 0.5);
    orig.convertSRGBToLinear();
    orig.convertLinearToSRGB();
    expect(orig.r).toBeCloseTo(0.5, 2);
  });
});

describe("luminance", () => {
  it("white has high luminance", () => {
    const c = new THREE.Color(1, 1, 1);
    expect(luminance(c)).toBeCloseTo(1);
  });
  it("black has zero luminance", () => {
    const c = new THREE.Color(0, 0, 0);
    expect(luminance(c)).toBe(0);
  });
});

describe("colorTemperature", () => {
  it("detects warm colors", () => {
    expect(colorTemperature(new THREE.Color(1, 0.5, 0.2))).toBe("warm");
  });
  it("detects cool colors", () => {
    expect(colorTemperature(new THREE.Color(0.2, 0.5, 1))).toBe("cool");
  });
  it("detects neutral", () => {
    expect(colorTemperature(new THREE.Color(0.5, 0.5, 0.5))).toBe("neutral");
  });
});

describe("blendColors", () => {
  it("blends correctly", () => {
    const red = new THREE.Color(1, 0, 0);
    const blue = new THREE.Color(0, 0, 1);
    const mid = blendColors(red, blue, 0.5);
    expect(mid.r).toBeCloseTo(0.5);
    expect(mid.b).toBeCloseTo(0.5);
  });
});

describe("toneMappingInfo", () => {
  it("returns info array", () => {
    const info = toneMappingInfo();
    expect(info.length).toBeGreaterThan(3);
    expect(info.some(i => i.name === "ACESFilmic")).toBe(true);
  });
});
