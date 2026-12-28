# راه‌حل تمرین‌های جلسهٔ ۳۸

## ۱. Score display

```ts
let score = 0;
const scoreSprite = createTextSprite("Score: 0");
function updateScore() {
  score++;
  // Redraw sprite texture
  scoreSprite.material.map = createTextTexture(`Score: ${score}`);
}
```

## ۲. Name tags

```ts
const colors = ["#ff0000", "#00ff00", "#0000ff", "#ffff00", "#ff00ff"];
objects.forEach((obj, i) => {
  createObjectLabel(obj, `Player ${i}`, new THREE.Vector3(0, 2, 0));
});
```

## ۳. 3D title

```ts
const font = await loadFont();
const title = create3DText("GAME OVER", font, { size: 2, bevelEnabled: true });
const mesh = new THREE.Mesh(title, new THREE.MeshStandardMaterial({ color: 0xff0000 }));
mesh.rotation.y = Math.PI / 4;
```

## ۴. Dynamic labels

```ts
function animate() {
  label.material.map = createTextTexture(`Time: ${Math.floor(time)}`);
}
```

## ۵. Speech bubbles

```ts
const bubble = createSpeechBubble("Hello!", { tail: true });
character.add(bubble);
bubble.position.set(0, 2, 0);
```

## ۶. Billboard text

```ts
// Sprite already faces camera — just position it
const text = createTextSprite("Fixed Text");
text.position.set(0, 5, -10);
```

## ۷. Outlined text

```ts
const outlined = createOutlinedText("TITLE", font, {
  size: 2,
  color: 0xffffff,
  outlineColor: 0x000000,
  outlineWidth: 0.1,
});
scene.add(outlined);
```

## ۸. Scene text

```ts
// Create text geometry, position on wall/sign
const sign = create3DText("OPEN", font, { size: 0.5 });
signMesh.position.set(0, 3, -5);
signMesh.rotation.y = Math.PI;
```
