import { describe, it, expect } from "vitest";
import { getTextureSize, initializeParticleData, DEFAULT_PARTICLE_CONFIG, SIMULATION_VERTEX, RENDER_FRAGMENT } from "./gpgpu";

describe("getTextureSize", () => {
  it("returns power of 2", () => {
    const { width, height } = getTextureSize(1000);
    expect(width).toBe(height);
    expect(width & (width - 1)).toBe(0); // Power of 2
  });

  it("fits particle count", () => {
    const count = 5000;
    const { width, height } = getTextureSize(count);
    expect(width * height).toBeGreaterThanOrEqual(count);
  });

  it("handles small counts", () => {
    const { width, height } = getTextureSize(10);
    expect(width).toBe(4);
    expect(height).toBe(4);
  });
});

describe("initializeParticleData", () => {
  it("returns correct size", () => {
    const count = 100;
    const data = initializeParticleData(count);
    const { width, height } = getTextureSize(count);
    expect(data.length).toBe(width * height * 4);
  });

  it("initializes particle data", () => {
    const data = initializeParticleData(10);
    expect(data.length).toBeGreaterThan(0);
    // Check first particle has reasonable values
    expect(data[0]).toBeGreaterThanOrEqual(-10);
    expect(data[0]).toBeLessThanOrEqual(10);
    expect(data[1]).toBeGreaterThanOrEqual(0);
    expect(data[1]).toBeLessThanOrEqual(10);
  });
});

describe("DEFAULT_PARTICLE_CONFIG", () => {
  it("has reasonable defaults", () => {
    expect(DEFAULT_PARTICLE_CONFIG.count).toBe(10000);
    expect(DEFAULT_PARTICLE_CONFIG.gravity).toBe(9.8);
    expect(DEFAULT_PARTICLE_CONFIG.lifeMin).toBeLessThan(DEFAULT_PARTICLE_CONFIG.lifeMax);
  });
});

describe("shaders", () => {
  it("simulation vertex reads texture", () => {
    expect(SIMULATION_VERTEX).toContain("texture2D");
    expect(SIMULATION_VERTEX).toContain("uDataTexture");
    expect(SIMULATION_VERTEX).toContain("uDeltaTime");
  });

  it("render fragment has soft edge", () => {
    expect(RENDER_FRAGMENT).toContain("smoothstep");
    expect(RENDER_FRAGMENT).toContain("discard");
  });
});
