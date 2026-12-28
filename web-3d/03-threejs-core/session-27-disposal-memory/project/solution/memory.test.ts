import { describe, it, expect, vi } from "vitest";
import * as THREE from "three";
import { disposeObject, ResourceTracker } from "./memory";

describe("disposeObject", () => {
  it("disposes geometry and material", () => {
    const geo = new THREE.BoxGeometry();
    const mat = new THREE.MeshStandardMaterial();
    const mesh = new THREE.Mesh(geo, mat);

    const geoSpy = vi.spyOn(geo, "dispose");
    const matSpy = vi.spyOn(mat, "dispose");

    disposeObject(mesh);

    expect(geoSpy).toHaveBeenCalled();
    expect(matSpy).toHaveBeenCalled();
  });

  it("handles nested children", () => {
    const group = new THREE.Group();
    const child = new THREE.Mesh(new THREE.BoxGeometry(), new THREE.MeshBasicMaterial());
    group.add(child);
    const geoSpy = vi.spyOn(child.geometry, "dispose");
    disposeObject(group);
    expect(geoSpy).toHaveBeenCalled();
  });
});

describe("ResourceTracker", () => {
  it("tracks and disposes resources", () => {
    const tracker = new ResourceTracker();
    const geo = new THREE.BoxGeometry();
    tracker.trackGeometry(geo);
    expect(tracker.counts.geometries).toBe(1);

    const geoSpy = vi.spyOn(geo, "dispose");
    tracker.disposeAll();
    expect(geoSpy).toHaveBeenCalled();
    expect(tracker.counts.geometries).toBe(0);
  });

  it("tracks multiple types", () => {
    const tracker = new ResourceTracker();
    tracker.trackGeometry(new THREE.BoxGeometry());
    tracker.trackMaterial(new THREE.MeshBasicMaterial());
    tracker.trackTexture(new THREE.Texture());
    expect(tracker.counts.geometries).toBe(1);
    expect(tracker.counts.materials).toBe(1);
    expect(tracker.counts.textures).toBe(1);
  });
});
