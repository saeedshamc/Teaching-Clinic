import { describe, it, expect, beforeAll } from "vitest";
import * as THREE from "three";
import {
  createCheckerTexture, createGradientTexture, createNoiseTexture,
  createUVTestTexture, configureTexture,
} from "./textures";

// Mock canvas for Node environment
beforeAll(() => {
  (globalThis as any).document = {
    createElement: () => ({
      width: 0, height: 0,
      getContext: () => ({
        fillStyle: "",
        fillRect: () => {},
        strokeStyle: "",
        lineWidth: 0,
        beginPath: () => {},
        moveTo: () => {},
        lineTo: () => {},
        stroke: () => {},
        fillText: () => {},
        font: "",
        createLinearGradient: () => ({ addColorStop: () => {} }),
        createImageData: (w: number, h: number) => ({ data: new Uint8ClampedArray(w * h * 4), width: w, height: h }),
        putImageData: () => {},
      }),
    }),
  };
});

describe("createCheckerTexture", () => {
  it("creates a texture", () => {
    const tex = createCheckerTexture();
    expect(tex).toBeInstanceOf(THREE.Texture);
  });
  it("sets repeat wrapping", () => {
    const tex = createCheckerTexture();
    expect(tex.wrapS).toBe(THREE.RepeatWrapping);
  });
});

describe("createGradientTexture", () => {
  it("creates texture with colorSpace", () => {
    const tex = createGradientTexture();
    expect(tex.colorSpace).toBe(THREE.SRGBColorSpace);
  });
});

describe("createNoiseTexture", () => {
  it("creates texture", () => {
    const tex = createNoiseTexture();
    expect(tex).toBeInstanceOf(THREE.Texture);
  });
});

describe("configureTexture", () => {
  it("sets repeat and offset", () => {
    const tex = new THREE.Texture();
    configureTexture(tex, 4, 2, THREE.MirroredRepeatWrapping, THREE.ClampToEdgeWrapping, 0.5, 0.5);
    expect(tex.repeat.x).toBe(4);
    expect(tex.repeat.y).toBe(2);
    expect(tex.offset.x).toBe(0.5);
    expect(tex.wrapS).toBe(THREE.MirroredRepeatWrapping);
  });
});
