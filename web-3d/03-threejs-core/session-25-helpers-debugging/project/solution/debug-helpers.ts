import * as THREE from "three";

/** Debug helpers for Three.js scenes. */

/** Create a debug overlay with common helpers. */
export function createDebugHelpers(scene: THREE.Scene): {
  axes: THREE.AxesHelper;
  grid: THREE.GridHelper;
  box: THREE.BoxHelper;
  remove: () => void;
} {
  const axes = new THREE.AxesHelper(5);
  const grid = new THREE.GridHelper(20, 20, 0x444444, 0x222222);

  scene.add(axes, grid);

  return {
    axes, grid,
    box: new THREE.BoxHelper(new THREE.Object3D()),
    remove: () => {
      scene.remove(axes, grid);
    },
  };
}

/** FPS counter overlay. */
export class FPSCounter {
  private el: HTMLElement;
  private frames = 0;
  private lastTime = performance.now();
  private fps = 0;

  constructor() {
    this.el = document.createElement("div");
    this.el.style.cssText = `
      position:fixed;top:10px;right:10px;
      background:rgba(0,0,0,0.7);color:#0f0;
      font-family:monospace;font-size:14px;padding:4px 8px;
      border-radius:4px;z-index:9999;pointer-events:none;
    `;
    document.body.appendChild(this.el);
  }

  tick(): void {
    this.frames++;
    const now = performance.now();
    if (now - this.lastTime >= 1000) {
      this.fps = Math.round((this.frames * 1000) / (now - this.lastTime));
      this.frames = 0;
      this.lastTime = now;
      this.el.textContent = `${this.fps} FPS`;
      this.el.style.color = this.fps < 30 ? "#f44" : this.fps < 50 ? "#ff0" : "#0f0";
    }
  }

  dispose(): void {
    this.el.remove();
  }
}

/** Draw call and triangle counter using renderer.info. */
export class RenderStats {
  private el: HTMLElement;

  constructor() {
    this.el = document.createElement("div");
    this.el.style.cssText = `
      position:fixed;top:10px;left:10px;
      background:rgba(0,0,0,0.7);color:#4af;
      font-family:monospace;font-size:12px;padding:6px 10px;
      border-radius:4px;z-index:9999;pointer-events:none;white-space:pre;
    `;
    document.body.appendChild(this.el);
  }

  update(renderer: THREE.WebGLRenderer): void {
    const info = renderer.info.render;
    this.el.textContent =
      `Draw calls: ${info.calls}\n` +
      `Triangles: ${info.triangles.toLocaleString()}\n` +
      `Geometries: ${renderer.info.memory.geometries}\n` +
      `Textures: ${renderer.info.memory.textures}`;
  }

  dispose(): void {
    this.el.remove();
  }
}

/** Scene graph inspector — shows object hierarchy. */
export class SceneInspector {
  private el: HTMLElement;
  private expanded = new Set<string>();

  constructor() {
    this.el = document.createElement("div");
    this.el.style.cssText = `
      position:fixed;bottom:10px;left:10px;max-width:300px;max-height:200px;
      overflow:auto;background:rgba(0,0,0,0.8);color:#fff;
      font-family:monospace;font-size:11px;padding:8px;
      border-radius:4px;z-index:9999;
    `;
    document.body.appendChild(this.el);
  }

  update(scene: THREE.Scene): void {
    const lines: string[] = [];
    const walk = (obj: THREE.Object3D, depth: number) => {
      const indent = "  ".repeat(depth);
      const name = obj.name || obj.type;
      const visible = obj.visible ? "" : " [hidden]";
      lines.push(`${indent}${name}${visible}`);
      for (const child of obj.children) walk(child, depth + 1);
    };
    walk(scene, 0);
    this.el.innerHTML = lines.join("<br>");
  }

  dispose(): void {
    this.el.remove();
  }
}

/** Toggle helpers visibility. */
export function toggleHelpers(helpers: THREE.Object3D[]): void {
  for (const h of helpers) h.visible = !h.visible;
}
