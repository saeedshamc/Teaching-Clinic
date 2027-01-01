# راه‌حل تمرین‌های جلسهٔ ۸۸

## ۱. Hover effect

```tsx
const [hovered, setHovered] = useState(false);
<mesh
  onPointerOver={() => setHovered(true)}
  onPointerOut={() => setHovered(false)}
  scale={hovered ? 1.1 : 1}
>
  <meshStandardMaterial color={hovered ? 'hotpink' : 'white'} />
</mesh>
```

## ۲. Click handler

```tsx
const [clicked, setClicked] = useState(false);
<mesh onClick={() => setClicked(!clicked)}>
  <meshStandardMaterial color={clicked ? 'red' : 'blue'} />
</mesh>
```

## ۳. Cursor

```tsx
useEffect(() => {
  document.body.style.cursor = hovered ? 'pointer' : 'default';
}, [hovered]);
```

## ۴. Drag

```tsx
const [dragging, setDragging] = useState(false);
useFrame(() => {
  if (meshRef.current && dragging) {
    // update position
  }
});
<mesh onPointerDown={() => setDragging(true)} onPointerUp={() => setDragging(false)}>
```

## ۵. Propagation

```tsx
<mesh onClick={(e) => { e.stopPropagation(); handleClick(); }}>
```

## ۶. Multi-touch

```tsx
// Use touch events or gesture library
// R3F supports touch via pointer events
```

## ۷. Gestures

```tsx
// Implement custom gesture recognizer
// Or use @use-gesture/react
```

## ۸. Optimization

```ts
// Throttle event handlers
const throttledHandler = throttle(handler, 16); // ~60fps
// Or use requestAnimationFrame batching
```
