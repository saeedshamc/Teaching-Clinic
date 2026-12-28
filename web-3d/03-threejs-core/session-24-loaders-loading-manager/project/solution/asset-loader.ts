import * as THREE from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { DRACOLoader } from "three/examples/jsm/loaders/DRACOLoader.js";
import { KTX2Loader } from "three/examples/jsm/loaders/KTX2Loader.js";

/** Asset loading system with progress tracking. */

export interface LoadProgress {
  loaded: number;
  total: number;
  percent: number;
}

export class AssetLoader {
  private manager: THREE.LoadingManager;
  private gltfLoader: GLTFLoader;
  private dracoLoader: DRACOLoader;
  private ktx2Loader: KTX2Loader;

  onProgress?: (p: LoadProgress) => void;
  onError?: (url: string) => void;
  onComplete?: () => void;

  constructor() {
    this.manager = new THREE.LoadingManager();
    this.manager.onProgress = (url, loaded, total) => {
      this.onProgress?.({ loaded, total, percent: total > 0 ? (loaded / total) * 100 : 0 });
    };
    this.manager.onError = (url) => this.onError?.(url);
    this.manager.onLoad = () => this.onComplete?.();

    this.gltfLoader = new GLTFLoader(this.manager);
    this.dracoLoader = new DRACOLoader(this.manager);
    this.ktx2Loader = new KTX2Loader(this.manager);

    // Configure decoders
    this.dracoLoader.setDecoderPath("https://www.gstatic.com/draco/versioned/decoders/1.5.7/");
    this.gltfLoader.setDRACOLoader(this.dracoLoader);
    this.ktx2Loader.detectSupport(new THREE.WebGLRenderer());
    this.gltfLoader.setKTX2Loader(this.ktx2Loader);
  }

  /** Load a GLTF/GLB model. */
  async loadModel(url: string): Promise<THREE.Group> {
    return new Promise((resolve, reject) => {
      this.gltfLoader.load(url,
        (gltf) => resolve(gltf.scene),
        undefined,
        reject
      );
    });
  }

  /** Load a GLTF with animations. */
  async loadModelWithAnimations(url: string): Promise<{ scene: THREE.Group; animations: THREE.AnimationClip[] }> {
    return new Promise((resolve, reject) => {
      this.gltfLoader.load(url,
        (gltf) => resolve({ scene: gltf.scene, animations: gltf.animations }),
        undefined,
        reject
      );
    });
  }

  /** Load a texture. */
  async loadTexture(url: string): Promise<THREE.Texture> {
    return new Promise((resolve, reject) => {
      new THREE.TextureLoader(this.manager).load(url,
        (tex) => {
          tex.colorSpace = THREE.SRGBColorSpace;
          resolve(tex);
        },
        undefined,
        reject
      );
    });
  }

  /** Load multiple assets in parallel. */
  async loadAll<T extends Record<string, () => Promise<unknown>>>(
    loaders: T
  ): Promise<{ [K in keyof T]: Awaited<ReturnType<T[K]>> }> {
    const entries = Object.entries(loaders) as [keyof T, () => Promise<unknown>][];
    const results = await Promise.allSettled(entries.map(([_, fn]) => fn()));

    const output = {} as { [K in keyof T]: Awaited<ReturnType<T[K]>> };
    const errors: Array<{ key: string; error: Error }> = [];

    results.forEach((result, i) => {
      const key = String(entries[i][0]);
      if (result.status === "fulfilled") {
        (output as Record<string, unknown>)[key] = result.value;
      } else {
        errors.push({ key, error: result.reason });
      }
    });

    if (errors.length > 0) {
      console.warn("Some assets failed to load:", errors);
    }

    return output;
  }

  /** Preload critical assets. */
  preload(urls: string[]): void {
    const loader = new THREE.FileLoader(this.manager);
    for (const url of urls) {
      loader.load(url, () => {});
    }
  }

  /** Dispose of all loaders. */
  dispose(): void {
    this.dracoLoader.dispose();
    this.ktx2Loader.dispose();
  }
}

/** Simple progress bar UI helper. */
export class ProgressBar {
  private el: HTMLElement;
  private bar: HTMLElement;
  private text: HTMLElement;

  constructor(container?: HTMLElement) {
    this.el = document.createElement("div");
    this.el.style.cssText = "position:fixed;top:0;left:0;width:100%;height:4px;background:#333;z-index:9999;";

    this.bar = document.createElement("div");
    this.bar.style.cssText = "height:100%;background:#4af;transition:width 0.3s;";
    this.bar.style.width = "0%";

    this.text = document.createElement("div");
    this.text.style.cssText = "position:fixed;top:50%;left:50%;transform:translate(-50%,-50%);color:#fff;font-family:sans-serif;";

    this.el.appendChild(this.bar);
    document.body.appendChild(this.el);
    document.body.appendChild(this.text);
    if (container) container.appendChild(this.el);
  }

  update(percent: number, label = "Loading..."): void {
    this.bar.style.width = `${percent}%`;
    this.text.textContent = `${label} ${Math.round(percent)}%`;
  }

  hide(): void {
    this.el.style.display = "none";
    this.text.style.display = "none";
  }

  show(): void {
    this.el.style.display = "block";
    this.text.style.display = "block";
  }
}
