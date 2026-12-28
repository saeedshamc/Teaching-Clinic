# راه‌حل تمرین‌های جلسهٔ ۱۵

## ۱. Pentagon cone

```ts
const geo = new THREE.ConeGeometry(1, 2, 5); // radialSegments=5 → pentagon
```

## ۲. Twisted plane

```ts
const geo = new THREE.PlaneGeometry(4, 4, 32, 32);
const pos = geo.attributes.position;
for (let i = 0; i < pos.count; i++) {
  const x = pos.getX(i), y = pos.getY(i);
  const angle = y * Math.PI / 2; // twist per height
  const nx = x * Math.cos(angle) - 0 * Math.sin(angle);
  const nz = x * Math.sin(angle);
  pos.setX(i, nx);
  pos.setZ(i, nz);
}
geo.computeVertexNormals();
```

## ۳. Terrain

```ts
function createTerrain(w=20,h=20,seg=64,amp=2) {
  const geo = new THREE.PlaneGeometry(w,h,seg,seg);
  geo.rotateX(-Math.PI/2);
  const pos = geo.attributes.position;
  for (let i=0;i<pos.count;i++) {
    const x=pos.getX(i), z=pos.getZ(i);
    pos.setY(i, Math.sin(x*0.3)*Math.cos(z*0.3)*amp + Math.sin(x*0.8)*0.5);
  }
  geo.computeVertexNormals();
  return geo;
}
```

## ۴. Custom attributes

```ts
geo.setAttribute("aColor", new THREE.BufferAttribute(colors, 3));
// In shader: attribute vec3 aColor; varying vec3 vColor; vColor = aColor;
```

## ۵. Torus knot

```ts
new THREE.TorusKnotGeometry(1, 0.3, 200, 32, 2, 3)
```

## ۶. Morphing

```ts
const t = (Math.sin(time) + 1) / 2;
for (let i=0;i<pos.count;i++) {
  pos.setX(i, lerp(g1.attributes.position.getX(i), g2.attributes.position.getX(i), t));
}
```

## ۷. Adaptive LOD

```ts
function updateTerrainLOD(terrain, camera) {
  const dist = camera.position.distanceTo(terrain.position);
  const newSeg = dist < 10 ? 128 : dist < 20 ? 64 : 32;
  if (newSeg !== currentSeg) {
    terrain.geometry.dispose();
    terrain.geometry = createTerrain(20, 20, newSeg);
  }
}
```
