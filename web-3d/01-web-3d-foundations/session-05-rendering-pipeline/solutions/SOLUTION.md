# راه‌حل تمرین‌ها — جلسهٔ ۵

## آسان

### ۱. drawQuad

```ts
drawQuad(v0: Vertex, v1: Vertex, v2: Vertex, v3: Vertex): void {
  this.rasterizeTriangle(v0, v1, v2);
  this.rasterizeTriangle(v0, v2, v3);
}
```

### ۲. Hue در toAscii

```ts
export function toAsciiColor(fb: Framebuffer): string {
  const lines: string[] = [];
  for (let y = 0; y < fb.height; y++) {
    let line = "";
    for (let x = 0; x < fb.width; x++) {
      const c = fb.get(x, y);
      if (c.r > 0.5 && c.g < 0.3) line += "R";
      else if (c.g > 0.5 && c.r < 0.3) line += "G";
      else if (c.b > 0.5) line += "B";
      else if (c.r + c.g + c.b > 0.3) line += "#";
      else line += " ";
    }
    lines.push(line);
  }
  return lines.join("\n");
}
```

### ۳. clear

```ts
clear(color: Color = { r: 0, g: 0, b: 0, a: 1 }): void {
  this.pixels.fill({ ...color });
  this.depth.fill(Infinity);
}
```

## متوسط

### ۴. FragmentShader callback

```ts
// در rasterizeTriangle، به جای flat color:
const frag = shader
  ? shader(px, py, z, [v0, v1, v2])
  : (color ?? blendColors(v0.color, v1.color, v2.color, w0, w1, w2));
this.pixels[idx] = { ...frag, a: 1 };
```

### ۵. depthOnly mode

```ts
depthOnly = false;
// در rasterizeTriangle:
this.pixels[idx] = this.depthOnly ? { r: 0, g: 0, b: z, a: 1 } : frag;
```

### ۶. Back-face culling

```ts
// Winding order: CCW = front
const winding = edge(v0.position, v1.position, v2.position);
if (winding < 0) return; // back-facing, skip
```

## سخت

### ۷. Bresenham line

```ts
rasterizeLine(x0: number, y0: number, x1: number, y1: number, color: Color): void {
  const dx = Math.abs(x1 - x0), dy = Math.abs(y1 - y0);
  const sx = x0 < x1 ? 1 : -1, sy = y0 < y1 ? 1 : -1;
  let err = dx - dy, x = x0, y = y0;
  while (true) {
    this.pixels[y * this.width + x] = { ...color };
    if (x === x1 && y === y1) break;
    const e2 = 2 * err;
    if (e2 > -dy) { err -= dy; x += sx; }
    if (e2 < dx) { err += dx; y += sy; }
  }
}
```

### ۸. renderCube

```ts
const verts = [
  [-1,-1,-1],[1,-1,-1],[1,1,-1],[-1,1,-1], // back
  [-1,-1,1],[1,-1,1],[1,1,1],[-1,1,1],     // front
];
const faces = [[0,1,2,3],[4,5,6,7],[0,1,5,4],[2,3,7,6],[0,3,7,4],[1,2,6,5]];
// برای هر face، project و rasterize
```

### ۹. Orthographic mode

```ts
drawTriangleOrtho(verts3D, shader?): void {
  const projected = verts3D.map(v => ({
    position: { x: v.pos[0], y: v.pos[1] },
    color: v.color ?? { r:1,g:1,b:1,a:1 },
    z: v.pos[2],
  }));
  this.rasterizeTriangle(projected[0], projected[1], projected[2]);
}
```
