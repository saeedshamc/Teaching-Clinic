# راه‌حل تمرین‌های جلسهٔ ۱۱۸

## ۱. Text approach

```ts
// Logo → 3d-text (real geometry, interactive)
// UI label → html-overlay (crisp, accessible)
// HUD → sdf-text (GPU efficient)
// Sign → canvas-texture (simple, any font)
```

## ۲. Typography scale

```tsx
<h1 style={{ fontSize: '3rem' }}>Hero Title</h1>
<h2 style={{ fontSize: '2rem' }}>Section</h2>
<p style={{ fontSize: '1rem' }}>Body text</p>
```

## ۳. Text width

```ts
const width = calculateTextWidth('Hello World', 1); // ~6.6
const offset = centerText('Hello World', 1); // ~-3.3
// mesh.position.x = offset → centered
```

## ۴. Font loading

```ts
async function loadFontWithFallback(url: string, fallback = 'helvetiker') {
  try {
    return await loader.loadAsync(url);
  } catch {
    return await loader.loadAsync(`/fonts/${fallback}.json`);
  }
}
```

## ۵. SDF text

```glsl
// Fragment shader
float sd = texture(fontAtlas, uv).r;
float alpha = smoothstep(0.5 - fwidth(sd), 0.5 + fwidth(sd), sd);
```

## ۶. Text layout

```ts
function layoutText(text: string, maxWidth: number, fontSize: number): string[] {
  const words = text.split(' ');
  const lines: string[] = [];
  let current = '';
  for (const word of words) {
    if (calculateTextWidth(current + word, fontSize) > maxWidth) {
      lines.push(current);
      current = word + ' ';
    } else {
      current += word + ' ';
    }
  }
  lines.push(current);
  return lines;
}
```

## ۷. Accessible 3d text

```tsx
// HTML overlay with aria-label
<div aria-label="3D Title Text" role="img">
  <canvas id="3d-text"></canvas>
</div>
```

## ۸. Performance test

```ts
// 3D text: ~1000 triangles per char → heavy
// HTML overlay: DOM elements → fast but limited styling
// SDF: 1 quad per text → fastest for many labels
```
