import { describe, it, expect } from "vitest";
import { Framebuffer, toAscii, type Vertex, type Color } from "./rasterizer";

const RED: Color = { r: 1, g: 0, b: 0, a: 1 };
const GREEN: Color = { r: 0, g: 1, b: 0, a: 1 };
const BLUE: Color = { r: 0, g: 0, b: 1, a: 1 };

function v(x: number, y: number, z = 0.5, color = RED): Vertex {
  return { position: { x, y }, color, z };
}

describe("Framebuffer", () => {
  it("initializes with background color", () => {
    const fb = new Framebuffer(4, 4, { r: 0, g: 0, b: 0, a: 1 });
    expect(fb.get(0, 0)).toEqual({ r: 0, g: 0, b: 0, a: 1 });
  });
});

describe("rasterizeTriangle", () => {
  it("draws a centered triangle", () => {
    const fb = new Framebuffer(10, 10, { r: 0, g: 0, b: 0, a: 1 });
    // Big triangle covering most of screen
    fb.rasterizeTriangle(v(-0.8, -0.8), v(0.8, -0.8), v(0, 0.8));
    const center = fb.get(5, 5);
    expect(center.r).toBeGreaterThan(0);
  });

  it("z-buffer keeps nearest fragment", () => {
    const fb = new Framebuffer(10, 10, { r: 0, g: 0, b: 0, a: 1 });
    // Far triangle (z=0.9)
    fb.rasterizeTriangle(v(-0.5, -0.5, 0.9, RED), v(0.5, -0.5, 0.9, RED), v(0, 0.5, 0.9, RED));
    // Near triangle (z=0.1) — should overwrite
    fb.rasterizeTriangle(v(-0.5, -0.5, 0.1, GREEN), v(0.5, -0.5, 0.1, GREEN), v(0, 0.5, 0.1, GREEN));
    const center = fb.get(5, 5);
    expect(center.g).toBeGreaterThan(0); // green wins
    expect(center.r).toBeLessThan(0.5);
  });

  it("flat color override", () => {
    const fb = new Framebuffer(10, 10, { r: 0, g: 0, b: 0, a: 1 });
    fb.rasterizeTriangle(v(-0.5, -0.5), v(0.5, -0.5), v(0, 0.5), BLUE);
    const center = fb.get(5, 5);
    expect(center.b).toBe(1);
    expect(center.r).toBe(0);
  });

  it("degenerate triangle draws nothing", () => {
    const fb = new Framebuffer(10, 10, { r: 0, g: 0, b: 0, a: 1 });
    const collinear = [v(0, 0), v(0.5, 0.5), v(1, 1)];
    fb.rasterizeTriangle(collinear[0], collinear[1], collinear[2]);
    // All pixels should remain background
    expect(fb.get(5, 5)).toEqual({ r: 0, g: 0, b: 0, a: 1 });
  });

  it("barycentric color blending works", () => {
    const fb = new Framebuffer(20, 20, { r: 0, g: 0, b: 0, a: 1 });
    fb.rasterizeTriangle(
      v(-0.9, -0.9, 0.5, RED),
      v(0.9, -0.9, 0.5, GREEN),
      v(0, 0.9, 0.5, BLUE)
    );
    // Center should be blend of all three
    const c = fb.get(10, 10);
    expect(c.r).toBeGreaterThan(0);
    expect(c.g).toBeGreaterThan(0);
    expect(c.b).toBeGreaterThan(0);
  });
});

describe("drawTriangle (full pipeline)", () => {
  it("projects 3D to 2D correctly", () => {
    const fb = new Framebuffer(16, 16, { r: 0, g: 0, b: 0, a: 1 });
    const camera = { fov: 60, near: 0.1, far: 10 };
    fb.drawTriangle(
      [
        { pos: [-1, -1, 2] as [number, number, number], color: RED },
        { pos: [1, -1, 2] as [number, number, number], color: GREEN },
        { pos: [0, 1, 2] as [number, number, number], color: BLUE },
      ],
      camera,
      { width: 16, height: 16 }
    );
    // Some pixels should be lit
    const lit = fb.pixels.filter((p) => p.r > 0 || p.g > 0 || p.b > 0).length;
    expect(lit).toBeGreaterThan(10);
  });
});

describe("toAscii", () => {
  it("produces ASCII representation", () => {
    const fb = new Framebuffer(8, 8, { r: 0, g: 0, b: 0, a: 1 });
    fb.rasterizeTriangle(v(-0.8, -0.8), v(0.8, -0.8), v(0, 0.8));
    const ascii = toAscii(fb);
    expect(ascii).toContain("\n");
    expect(ascii.split("\n")).toHaveLength(8);
  });
});
