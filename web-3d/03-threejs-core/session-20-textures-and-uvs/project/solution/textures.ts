import * as THREE from "three";

/** Procedural texture generators — no external files needed. */

/** Create a canvas-based checkerboard texture. */
export function createCheckerTexture(size = 512, squares = 8): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = size;
  const ctx = canvas.getContext("2d")!;
  const sq = size / squares;

  for (let y = 0; y < squares; y++) {
    for (let x = 0; x < squares; x++) {
      ctx.fillStyle = (x + y) % 2 === 0 ? "#ffffff" : "#333333";
      ctx.fillRect(x * sq, y * sq, sq, sq);
    }
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/** Create a gradient texture. */
export function createGradientTexture(size = 256): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 1;
  canvas.height = size;
  const ctx = canvas.getContext("2d")!;
  const grad = ctx.createLinearGradient(0, 0, 0, size);
  grad.addColorStop(0, "#ff0000");
  grad.addColorStop(0.5, "#00ff00");
  grad.addColorStop(1, "#0000ff");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 1, size);
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/** Create a noise texture using value noise. */
export function createNoiseTexture(size = 256): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = size;
  const ctx = canvas.getContext("2d")!;
  const img = ctx.createImageData(size, size);

  // Simple value noise
  const grid: number[] = [];
  const gSize = 16;
  for (let i = 0; i < gSize * gSize; i++) grid.push(Math.random());

  const smooth = (t: number) => t * t * (3 - 2 * t);

  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const gx = (x / size) * gSize;
      const gy = (y / size) * gSize;
      const x0 = Math.floor(gx) % gSize;
      const y0 = Math.floor(gy) % gSize;
      const x1 = (x0 + 1) % gSize;
      const y1 = (y0 + 1) % gSize;
      const tx = smooth(gx - Math.floor(gx));
      const ty = smooth(gy - Math.floor(gy));

      const v00 = grid[y0 * gSize + x0];
      const v10 = grid[y0 * gSize + x1];
      const v01 = grid[y1 * gSize + x0];
      const v11 = grid[y1 * gSize + x1];

      const v = (v00 * (1 - tx) + v10 * tx) * (1 - ty) +
                (v01 * (1 - tx) + v11 * tx) * ty;
      const val = Math.floor(v * 255);
      const idx = (y * size + x) * 4;
      img.data[idx] = img.data[idx + 1] = img.data[idx + 2] = val;
      img.data[idx + 3] = 255;
    }
  }
  ctx.putImageData(img, 0, 0);
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  return tex;
}

/** Create a UV test texture (grid with labels). */
export function createUVTestTexture(): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 512;
  const ctx = canvas.getContext("2d")!;

  // Background
  ctx.fillStyle = "#222";
  ctx.fillRect(0, 0, 512, 512);

  // Grid lines
  ctx.strokeStyle = "#fff";
  ctx.lineWidth = 2;
  for (let i = 0; i <= 8; i++) {
    const p = i * 64;
    ctx.beginPath(); ctx.moveTo(p, 0); ctx.lineTo(p, 512); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(0, p); ctx.lineTo(512, p); ctx.stroke();
  }

  // Labels
  ctx.fillStyle = "#fff";
  ctx.font = "24px monospace";
  for (let i = 0; i <= 8; i++) {
    const p = i * 64 + 4;
    ctx.fillText(`${i}/8`, p, 30);
    ctx.fillText(`${i}/8`, 4, p + 20);
  }

  // Center cross
  ctx.strokeStyle = "#ff0";
  ctx.lineWidth = 3;
  ctx.beginPath(); ctx.moveTo(256, 0); ctx.lineTo(256, 512); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(0, 256); ctx.lineTo(512, 256); ctx.stroke();

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/** Texture loader with error handling. */
export function loadTexture(url: string): Promise<THREE.Texture> {
  return new Promise((resolve, reject) => {
    new THREE.TextureLoader().load(
      url,
      (tex) => {
        tex.colorSpace = THREE.SRGBColorSpace;
        resolve(tex);
      },
      undefined,
      reject
    );
  });
}

/** Configure texture wrapping and repeat. */
export function configureTexture(
  tex: THREE.Texture,
  repeatX = 1,
  repeatY = 1,
  wrapS = THREE.RepeatWrapping,
  wrapT = THREE.RepeatWrapping,
  offsetX = 0,
  offsetY = 0
): THREE.Texture {
  tex.wrapS = wrapS;
  tex.wrapT = wrapT;
  tex.repeat.set(repeatX, repeatY);
  tex.offset.set(offsetX, offsetY);
  tex.needsUpdate = true;
  return tex;
}
