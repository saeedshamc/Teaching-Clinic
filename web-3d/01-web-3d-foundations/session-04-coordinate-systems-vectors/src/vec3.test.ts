import { describe, it, expect } from "vitest";
import { Vec3, deg2rad, rad2deg, convertHandedness, COORDINATE_SYSTEMS } from "./vec3";

describe("Vec3 basics", () => {
  it("creates and clones", () => {
    const a = new Vec3(1, 2, 3);
    const b = a.clone();
    expect(b.equals(a)).toBe(true);
    b.x = 99;
    expect(a.x).toBe(1); // clone is independent
  });
  it("constants", () => {
    expect(Vec3.UP.y).toBe(1);
    expect(Vec3.FORWARD.z).toBe(-1);
  });
});

describe("arithmetic", () => {
  it("add/sub/scale/neg", () => {
    const a = new Vec3(1, 2, 3), b = new Vec3(4, 5, 6);
    expect(a.add(b)).toEqual(new Vec3(5, 7, 9));
    expect(b.sub(a)).toEqual(new Vec3(3, 3, 3));
    expect(a.scale(2)).toEqual(new Vec3(2, 4, 6));
    expect(a.neg()).toEqual(new Vec3(-1, -2, -3));
  });
});

describe("dot & cross", () => {
  it("dot product", () => {
    expect(new Vec3(1, 0, 0).dot(new Vec3(0, 1, 0))).toBe(0); // perpendicular
    expect(new Vec3(1, 0, 0).dot(new Vec3(1, 0, 0))).toBe(1); // parallel
    expect(new Vec3(1, 2, 3).dot(new Vec3(4, 5, 6))).toBe(32);
  });
  it("cross product", () => {
    const c = new Vec3(1, 0, 0).cross(new Vec3(0, 1, 0));
    expect(c).toEqual(new Vec3(0, 0, 1));
    // cross of parallel vectors is zero
    expect(new Vec3(1, 0, 0).cross(new Vec3(2, 0, 0)).length()).toBe(0);
  });
  it("cross product right-hand rule", () => {
    // X × Y = Z in right-handed system
    expect(new Vec3(0, 1, 0).cross(new Vec3(1, 0, 0))).toEqual(new Vec3(0, 0, -1));
  });
});

describe("length & normalize", () => {
  it("length", () => {
    expect(new Vec3(3, 4, 0).length()).toBe(5);
    expect(Vec3.ZERO.length()).toBe(0);
  });
  it("normalize", () => {
    const v = new Vec3(0, 0, 10).normalize();
    expect(v.z).toBe(1);
    expect(Vec3.ZERO.normalize().length()).toBe(0); // safe
  });
  it("distance", () => {
    expect(new Vec3(0, 0, 0).distanceTo(new Vec3(3, 4, 0))).toBe(5);
  });
});

describe("lerp & interpolation", () => {
  it("lerp midpoint", () => {
    const mid = new Vec3(0, 0, 0).lerp(new Vec3(10, 20, 30), 0.5);
    expect(mid).toEqual(new Vec3(5, 10, 15));
  });
  it("lerp endpoints", () => {
    const a = new Vec3(1, 1, 1), b = new Vec3(5, 5, 5);
    expect(a.lerp(b, 0)).toEqual(a);
    expect(a.lerp(b, 1)).toEqual(b);
  });
});

describe("angle conversions", () => {
  it("deg2rad/rad2deg roundtrip", () => {
    expect(rad2deg(deg2rad(90))).toBeCloseTo(90);
    expect(deg2rad(180)).toBeCloseTo(Math.PI);
  });
});

describe("coordinate systems", () => {
  it("threejs is right-handed with -Z forward", () => {
    expect(COORDINATE_SYSTEMS.threejs.handedness).toBe("right");
    expect(COORDINATE_SYSTEMS.threejs.forward.z).toBe(-1);
  });
  it("unity is left-handed with +Z forward", () => {
    expect(COORDINATE_SYSTEMS.unity.handedness).toBe("left");
    expect(COORDINATE_SYSTEMS.unity.forward.z).toBe(1);
  });
  it("handedness conversion negates Z", () => {
    const v = new Vec3(1, 2, 3);
    const converted = convertHandedness(v, true);
    expect(converted.z).toBe(-3);
    expect(converted.x).toBe(1);
  });
});
