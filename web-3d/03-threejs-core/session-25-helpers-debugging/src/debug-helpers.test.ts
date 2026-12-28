import { describe, it, expect } from "vitest";
import * as THREE from "three";
import { FPSCounter } from "./debug-helpers";

describe("FPSCounter", () => {
  it("creates DOM element", () => {
    // Mock document for Node
    const mockDoc = {
      createElement: () => ({
        style: {},
        textContent: "",
        remove: () => {},
      }),
      body: { appendChild: () => {} },
    };
    (globalThis as any).document = mockDoc;

    const fps = new FPSCounter();
    expect(fps).toBeDefined();
    fps.dispose();
  });
});
