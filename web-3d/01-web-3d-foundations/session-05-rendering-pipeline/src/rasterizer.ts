/**
 * A minimal software rasterizer that mirrors the real GPU pipeline:
 *   vertex processing → clip → perspective divide → rasterization → fragment shading
 *
 * Implemented in plain TypeScript so it runs in Node/Vitest and makes
 * the pipeline tangible: you can see exactly what the GPU does per pixel.
 */

export interface Vec2 { x: number; y: number }
export interface Color { r: number; g: number; b: number; a: number }

export interface Vertex {
  position: Vec2;   // NDC coords after projection (-1..1)
  color: Color;
  z: number;        // depth for z-buffer (0 = near, 1 = far)
}

export type FragmentShader = (x: number, y: number, z: number, verts: Vertex[]) => Color;

export class Framebuffer {
  readonly width: number;
  readonly height: number;
  readonly pixels: Color[];
  private depth: Float32Array;

  constructor(width: number, height: number, bg: Color = { r: 0, g: 0, b: 0, a: 1 }) {
    this.width = width;
    this.height = height;
    this.pixels = new Array(width * height).fill({ ...bg });
    this.depth = new Float32Array(width * height).fill(Infinity);
  }

  get(x: number, y: number): Color {
    return this.pixels[y * this.width + x];
  }

  /** Rasterize a triangle with flat color and z-buffering. */
  rasterizeTriangle(v0: Vertex, v1: Vertex, v2: Vertex, color?: Color): void {
    // Bounding box in pixel space
    const minX = Math.max(0, Math.floor(Math.min(v0.position.x, v1.position.x, v2.position.x) * this.width / 2 + this.width / 2));
    const maxX = Math.min(this.width - 1, Math.ceil(Math.max(v0.position.x, v1.position.x, v2.position.x) * this.width / 2 + this.width / 2));
    const minY = Math.max(0, Math.floor(Math.min(v0.position.y, v1.position.y, v2.position.y) * this.height / 2 + this.height / 2));
    const maxY = Math.min(this.height - 1, Math.ceil(Math.max(v0.position.y, v1.position.y, v2.position.y) * this.height / 2 + this.height / 2));

    // Edge functions for barycentric coordinates
    const area = edge(v0.position, v1.position, v2.position);
    if (Math.abs(area) < 1e-10) return; // degenerate

    for (let py = minY; py <= maxY; py++) {
      for (let px = minX; px <= maxX; px++) {
        // Pixel center in NDC
        const nx = ((px + 0.5) / this.width) * 2 - 1;
        const ny = ((py + 0.5) / this.height) * 2 - 1;
        const p = { x: nx, y: ny };

        const w0 = edge(v1.position, v2.position, p) / area;
        const w1 = edge(v2.position, v0.position, p) / area;
        const w2 = edge(v0.position, v1.position, p) / area;

        // Inside triangle? (barycentric coords all >= 0, with small epsilon)
        const eps = -1e-6;
        if (w0 >= eps && w1 >= eps && w2 >= eps) {
          // Perspective-correct depth interpolation
          const z = 1 / (w0 / v0.z + w1 / v1.z + w2 / v2.z);
          const idx = py * this.width + px;
          if (z < this.depth[idx]) {
            this.depth[idx] = z;
            // Fragment shader: flat color or barycentric blend
            const frag = color ?? blendColors(v0.color, v1.color, v2.color, w0, w1, w2);
            this.pixels[idx] = { ...frag, a: 1 };
          }
        }
      }
    }
  }

  /** Full pipeline demo: vertex → NDC → rasterize with custom shader. */
  drawTriangle(
    verts3D: { pos: [number, number, number]; color?: Color }[],
    camera: { fov: number; near: number; far: number },
    viewport: { width: number; height: number },
    shader?: FragmentShader
  ): void {
    // Vertex processing: project 3D → clip → NDC
    const projected = verts3D.map((v) => {
      const [x, y, z] = v.pos;
      // Simple perspective projection
      const f = 1 / Math.tan((camera.fov * Math.PI) / 360);
      const aspect = viewport.width / viewport.height;
      const ndcX = (x * f) / (aspect * z);
      const ndcY = (y * f) / z;
      const ndcZ = (z - camera.near) / (camera.far - camera.near); // 0..1 depth
      return {
        position: { x: ndcX, y: ndcY } as Vec2,
        color: v.color ?? { r: 1, g: 1, b: 1, a: 1 },
        z: ndcZ,
      } satisfies Vertex;
    });

    this.rasterizeTriangle(projected[0], projected[1], projected[2]);
  }
}

function edge(a: Vec2, b: Vec2, p: Vec2): number {
  return (p.x - a.x) * (b.y - a.y) - (p.y - a.y) * (b.x - a.x);
}

function blendColors(c0: Color, c1: Color, c2: Color, w0: number, w1: number, w2: number): Color {
  return {
    r: c0.r * w0 + c1.r * w1 + c2.r * w2,
    g: c0.g * w0 + c1.g * w1 + c2.g * w2,
    b: c0.b * w0 + c1.b * w1 + c2.b * w2,
    a: 1,
  };
}

/** Convert framebuffer to ASCII art for terminal visualization. */
export function toAscii(fb: Framebuffer): string {
  const chars = " .:-=+*#%@";
  const lines: string[] = [];
  for (let y = 0; y < fb.height; y++) {
    let line = "";
    for (let x = 0; x < fb.width; x++) {
      const c = fb.get(x, y);
      const lum = 0.299 * c.r + 0.587 * c.g + 0.114 * c.b;
      line += chars[Math.min(chars.length - 1, Math.floor(lum * chars.length))];
    }
    lines.push(line);
  }
  return lines.join("\n");
}
