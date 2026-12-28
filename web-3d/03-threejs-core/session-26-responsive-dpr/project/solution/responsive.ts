/** Responsive utilities for Three.js rendering. */

export interface ResponsiveConfig {
  maxPixelRatio?: number;
  minPixelRatio?: number;
  onResize?: (width: number, height: number) => void;
}

/** Handle window resize for renderer and camera. */
export function setupResponsive(
  camera: { aspect: number; updateProjectionMatrix: () => void },
  renderer: { setSize: (w: number, h: number, updateStyle?: boolean) => void; setPixelRatio: (r: number) => void },
  config: ResponsiveConfig = {}
): () => void {
  const maxPR = config.maxPixelRatio ?? 2;
  const minPR = config.minPixelRatio ?? 1;

  function updateSize() {
    const w = window.innerWidth;
    const h = window.innerHeight;
    const dpr = Math.min(Math.max(window.devicePixelRatio, minPR), maxPR);

    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h);
    renderer.setPixelRatio(dpr);
    config.onResize?.(w, h);
  }

  updateSize(); // initial
  window.addEventListener("resize", updateSize);
  return () => window.removeEventListener("resize", updateSize);
}

/** Observe container resize (for embedded scenes). */
export function observeContainer(
  container: HTMLElement,
  camera: { aspect: number; updateProjectionMatrix: () => void },
  renderer: { setSize: (w: number, h: number, updateStyle?: boolean) => void; setPixelRatio: (r: number) => void },
  config: ResponsiveConfig = {}
): () => void {
  const observer = new ResizeObserver((entries) => {
    for (const entry of entries) {
      const { width, height } = entry.contentRect;
      const dpr = Math.min(Math.max(window.devicePixelRatio, config.minPixelRatio ?? 1), config.maxPixelRatio ?? 2);
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height);
      renderer.setPixelRatio(dpr);
      config.onResize?.(width, height);
    }
  });
  observer.observe(container);
  return () => observer.disconnect();
}

/** Toggle fullscreen on canvas/container. */
export function toggleFullscreen(element: HTMLElement): void {
  if (!document.fullscreenElement) {
    element.requestFullscreen();
  } else {
    document.exitFullscreen();
  }
}

/** Get current device pixel ratio (capped). */
export function getPixelRatio(max = 2): number {
  return Math.min(window.devicePixelRatio, max);
}

/** Detect if device is mobile/small screen. */
export function isMobile(): boolean {
  return window.innerWidth < 768 || /Android|iPhone|iPad|iPod/i.test(navigator.userAgent);
}

/** Adaptive quality based on screen size and DPR. */
export function getAdaptiveQuality(): { pixelRatio: number; shadows: boolean; antialias: boolean } {
  const dpr = window.devicePixelRatio;
  const w = window.innerWidth;
  const mobile = isMobile();

  if (mobile || w < 1024) {
    return {
      pixelRatio: Math.min(dpr, 1.5),
      shadows: dpr <= 2,
      antialias: false,
    };
  }
  return {
    pixelRatio: Math.min(dpr, 2),
    shadows: true,
    antialias: true,
  };
}
