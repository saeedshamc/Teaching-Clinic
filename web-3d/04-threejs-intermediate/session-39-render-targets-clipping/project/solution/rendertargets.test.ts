import { describe, it, expect } from "vitest";
import * as THREE from "three";
import {
  createRenderTarget, createClippingPlane, createClippingBox,
  createStencilMask, applyStencilTest, createStencilRenderTarget,
} from "./rendertargets";

describe("createRenderTarget", () => {
  it("creates render target with correct size", () => {
    const rt = createRenderTarget(512, 512);
    expect(rt.width).toBe(512);
    expect(rt.height).toBe(512);
  });

  it("creates with depth texture", () => {
    const rt = createRenderTarget(256, 256, { depthTexture: true });
    expect(rt.depthTexture).toBeDefined();
  });
});

describe("Clipping planes", () => {
  it("creates clipping plane", () => {
    const plane = createClippingPlane(new THREE.Vector3(0, 1, 0), 0);
    expect(plane.normal.y).toBe(1);
  });

  it("creates clipping box", () => {
    const planes = createClippingBox(
      new THREE.Vector3(-1, -1, -1),
      new THREE.Vector3(1, 1, 1)
    );
    expect(planes).toHaveLength(6);
  });
});

describe("Stencil", () => {
  it("creates stencil mask", () => {
    const mask = createStencilMask(new THREE.BoxGeometry());
    expect(mask.material.stencilWrite).toBe(true);
    expect(mask.material.stencilRef).toBe(1);
  });

  it("applies stencil test", () => {
    const mat = new THREE.MeshBasicMaterial();
    applyStencilTest(mat, 1);
    expect(mat.stencilFunc).toBe(THREE.EqualStencilFunc);
    expect(mat.stencilWrite).toBe(false);
  });

  it("creates stencil render target", () => {
    const rt = createStencilRenderTarget(512, 512);
    expect(rt).toBeDefined();
  });
});
