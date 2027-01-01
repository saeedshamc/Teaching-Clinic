# راه‌حل تمرین‌های جلسهٔ ۷۶

## ۱. Gallery item

```ts
const newItem: GalleryItem = {
  id: "my-effect",
  name: "My Effect",
  category: "basics",
  difficulty: "Easy",
  description: "Custom shader effect",
  fragmentShader: `void main() { gl_FragColor = vec4(1.0); }`,
};
GALLERY_ITEMS.push(newItem);
```

## ۲. Category filter

```ts
const basics = filterByCategory(GALLERY_ITEMS, "basics");
console.log(basics.map(i => i.name));
```

## ۳. Search

```ts
// Improve with fuzzy matching
function fuzzySearch(items, query) {
  return items.filter(item => {
    const name = item.name.toLowerCase();
    const desc = item.description.toLowerCase();
    const q = query.toLowerCase();
    // Simple fuzzy: all chars in order
    return q.split("").every(c => name.includes(c) || desc.includes(c));
  });
}
```

## ۴. Combined filter

```ts
const easyBasics = GALLERY_ITEMS
  .filter(i => i.category === "basics")
  .filter(i => i.difficulty === "Easy");
```

## ۵. Gallery UI

```tsx
// React component
function ShaderGallery({ items }) {
  return (
    <div className="grid grid-cols-3 gap-4">
      {items.map(item => (
        <ShaderCard key={item.id} item={item} />
      ))}
    </div>
  );
}
```

## ۶. Thumbnails

```ts
// Generate thumbnail from shader
// Render shader to small canvas, capture as image
const thumbnail = renderer.domElement.toDataURL();
```

## ۷. Live editor

```ts
// Monaco editor + live preview
// Update shader on change, recompile material
```

## ۸. Export

```ts
function exportShader(item) {
  const code = `
// ${item.name}
const vertexShader = \`${item.vertexShader}\`;
const fragmentShader = \`${item.fragmentShader}\`;
  `;
  navigator.clipboard.writeText(code);
}
```
