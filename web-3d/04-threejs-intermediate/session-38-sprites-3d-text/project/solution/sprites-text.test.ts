import { describe, it, expect } from "vitest";
import * as THREE from "three";
import { createTextSprite, createObjectLabel, createNameTag, createOutlinedText } from "./sprites-text";

// Mock document for canvas
const mockCtx = {
  font: "",
  measureText: (t: string) => ({ width: t.length * 20 }),
  fillRect: () => {},
  fillText: () => {},
  beginPath: () => {},
  moveTo: () => {},
  lineTo: () => {},
  closePath: () => {},
  fill: () => {},
  createRadialGradient: () => ({ addColorStop: () => {} }),
  fillStyle: "",
  textAlign: "",
  textBaseline: "",
};

(global as any).document = {
  createElement: () => ({
    width: 0, height: 0,
    getContext: () => mockCtx,
  }),
};

describe("createTextSprite", () => {
  it("creates a sprite", () => {
    const sprite = createTextSprite("Hello");
    expect(sprite).toBeInstanceOf(THREE.Sprite);
  });

  it("has correct scale", () => {
    const sprite = createTextSprite("Test", { fontSize: 48 });
    expect(sprite.scale.x).toBeGreaterThan(0);
    expect(sprite.scale.y).toBeGreaterThan(0);
  });
});

describe("createObjectLabel", () => {
  it("adds sprite to object", () => {
    const obj = new THREE.Object3D();
    const label = createObjectLabel(obj, "Label");
    expect(obj.children).toContain(label);
  });

  it("positions label with offset", () => {
    const obj = new THREE.Object3D();
    const label = createObjectLabel(obj, "Label", new THREE.Vector3(0, 2, 0));
    expect(label.position.y).toBe(2);
  });
});

describe("createNameTag", () => {
  it("creates name tag sprite", () => {
    const tag = createNameTag("Player1");
    expect(tag).toBeInstanceOf(THREE.Sprite);
  });
});

describe("createOutlinedText", () => {
  it("creates group with outline", () => {
    const mockFont = {
      generateShapes: () => [],
      data: {},
    };
    const group = createOutlinedText("Test", mockFont);
    expect(group.children.length).toBe(2); // main + outline
  });
});
