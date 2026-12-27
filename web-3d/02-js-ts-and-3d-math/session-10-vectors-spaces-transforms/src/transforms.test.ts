import { describe, it, expect } from "vitest";
import { Vec3, Mat4, SceneNode } from "./transforms";

describe("Vec3", () => {
  it("adds vectors", () => {
    const a = new Vec3(1, 2, 3), b = new Vec3(4, 5, 6);
    expect(Vec3.add(a, b)).toEqual(new Vec3(5, 7, 9));
  });

  it("computes dot product", () => {
    expect(new Vec3(1, 0, 0).dot(new Vec3(0, 1, 0))).toBe(0);
    expect(new Vec3(1, 0, 0).dot(new Vec3(1, 0, 0))).toBe(1);
    expect(new Vec3(1, 2, 3).dot(new Vec3(4, 5, 6))).toBe(32);
  });

  it("computes cross product", () => {
    const c = new Vec3(1, 0, 0).cross(new Vec3(0, 1, 0));
    expect(c.x).toBeCloseTo(0);
    expect(c.y).toBeCloseTo(0);
    expect(c.z).toBeCloseTo(1);
  });

  it("normalizes", () => {
    const v = new Vec3(3, 0, 4).normalize();
    expect(v.length()).toBeCloseTo(1);
    expect(v.x).toBeCloseTo(0.6);
    expect(v.z).toBeCloseTo(0.8);
  });

  it("handles zero vector normalize", () => {
    const v = new Vec3(0, 0, 0).normalize();
    expect(v.length()).toBe(0);
  });

  it("lerps", () => {
    const a = new Vec3(0, 0, 0), b = new Vec3(10, 20, 30);
    expect(a.lerp(b, 0.5)).toEqual(new Vec3(5, 10, 15));
    expect(a.lerp(b, 0)).toEqual(a);
    expect(a.lerp(b, 1)).toEqual(b);
  });

  it("computes distance", () => {
    expect(new Vec3(0, 0, 0).distanceTo(new Vec3(3, 4, 0))).toBeCloseTo(5);
  });
});

describe("Mat4", () => {
  it("identity transforms point unchanged", () => {
    const p = new Vec3(1, 2, 3);
    expect(Mat4.identity().transformPoint(p).equals(p)).toBe(true);
  });

  it("translation moves point", () => {
    const m = Mat4.translation(10, 0, 0);
    const p = m.transformPoint(new Vec3(1, 2, 3));
    expect(p.x).toBeCloseTo(11);
    expect(p.y).toBeCloseTo(2);
    expect(p.z).toBeCloseTo(3);
  });

  it("scale multiplies coordinates", () => {
    const m = Mat4.scale(2, 3, 4);
    const p = m.transformPoint(new Vec3(1, 1, 1));
    expect(p.x).toBeCloseTo(2);
    expect(p.y).toBeCloseTo(3);
    expect(p.z).toBeCloseTo(4);
  });

  it("rotY 90 degrees", () => {
    const m = Mat4.rotY(Math.PI / 2);
    // Rotating (1,0,0) by 90° around Y → (0,0,-1) in right-handed
    const p = m.transformPoint(new Vec3(1, 0, 0));
    expect(p.x).toBeCloseTo(0, 5);
    expect(p.z).toBeCloseTo(-1, 5);
  });

  it("composes T * R * S", () => {
    // Scale by 2, then translate by (10,0,0)
    const m = Mat4.translation(10, 0, 0).multiply(Mat4.scale(2, 2, 2));
    const p = m.transformPoint(new Vec3(1, 0, 0));
    // First scale: (2,0,0), then translate: (12,0,0)
    expect(p.x).toBeCloseTo(12);
  });
});

describe("SceneNode", () => {
  it("computes world position through hierarchy", () => {
    const root = new SceneNode();
    root.position = new Vec3(10, 0, 0);

    const child = new SceneNode();
    child.position = new Vec3(0, 5, 0);
    root.addChild(child);

    const grandchild = new SceneNode();
    grandchild.position = new Vec3(0, 0, 2);
    child.addChild(grandchild);

    const worldPos = grandchild.localToWorld(new Vec3(0, 0, 0));
    expect(worldPos.x).toBeCloseTo(10);
    expect(worldPos.y).toBeCloseTo(5);
    expect(worldPos.z).toBeCloseTo(2);
  });

  it("applies local scale in world transform", () => {
    const parent = new SceneNode();
    parent.scale = new Vec3(2, 2, 2);

    const child = new SceneNode();
    child.position = new Vec3(1, 0, 0);
    parent.addChild(child);

    const worldPos = child.localToWorld(new Vec3(0, 0, 0));
    expect(worldPos.x).toBeCloseTo(2); // scaled by parent's 2x
  });
});
