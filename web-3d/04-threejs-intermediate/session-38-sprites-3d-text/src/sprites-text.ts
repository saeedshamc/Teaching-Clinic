import * as THREE from "three";
import { FontLoader } from "three/examples/jsm/loaders/FontLoader.js";
import { TextGeometry } from "three/examples/jsm/geometries/TextGeometry.js";

/** Sprite and 3D text helpers. */

/** Create a text sprite — always faces camera. */
export function createTextSprite(
  text: string,
  options: {
    fontSize?: number;
    color?: string;
    backgroundColor?: string;
    padding?: number;
    fontFamily?: string;
  } = {}
): THREE.Sprite {
  const {
    fontSize = 48,
    color = "#ffffff",
    backgroundColor = "rgba(0,0,0,0.7)",
    padding = 16,
    fontFamily = "Arial, sans-serif",
  } = options;

  // Create canvas for text
  const canvas = document.createElement("canvas");
  const ctx = canvas.getContext("2d")!;
  const font = `${fontSize}px ${fontFamily}`;
  ctx.font = font;

  const metrics = ctx.measureText(text);
  const width = Math.ceil(metrics.width) + padding * 2;
  const height = fontSize + padding * 2;
  canvas.width = width;
  canvas.height = height;

  // Redraw with correct size
  ctx.font = font;
  ctx.fillStyle = backgroundColor;
  ctx.fillRect(0, 0, width, height);
  ctx.fillStyle = color;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(text, width / 2, height / 2);

  const texture = new THREE.CanvasTexture(canvas);
  texture.minFilter = THREE.LinearFilter;

  const material = new THREE.SpriteMaterial({
    map: texture,
    transparent: true,
    depthTest: false,
  });

  const sprite = new THREE.Sprite(material);
  sprite.scale.set(width / 100, height / 100, 1);
  return sprite;
}

/** Create 3D text geometry. */
export function create3DText(
  text: string,
  font: any, // THREE.Font
  options: {
    size?: number;
    height?: number;
    curveSegments?: number;
    bevelEnabled?: boolean;
    bevelThickness?: number;
    bevelSize?: number;
    bevelSegments?: number;
  } = {}
): TextGeometry {
  const {
    size = 1,
    height = 0.2,
    curveSegments = 12,
    bevelEnabled = true,
    bevelThickness = 0.02,
    bevelSize = 0.02,
    bevelSegments = 3,
  } = options;

  const geometry = new TextGeometry(text, {
    font,
    size,
    height,
    curveSegments,
    bevelEnabled,
    bevelThickness,
    bevelSize,
    bevelSegments,
  });

  geometry.center();
  return geometry;
}

/** Load a font for 3D text. */
export async function loadFont(url = "https://threejs.org/examples/fonts/helvetiker_regular.typeface.json"): Promise<any> {
  const loader = new FontLoader();
  return new Promise((resolve, reject) => {
    loader.load(url, resolve, undefined, reject);
  });
}

/** Create a label that follows an object. */
export function createObjectLabel(
  object: THREE.Object3D,
  text: string,
  offset = new THREE.Vector3(0, 1, 0)
): THREE.Sprite {
  const sprite = createTextSprite(text, { fontSize: 32, color: "#ffff00" });
  sprite.position.copy(offset);
  object.add(sprite);
  return sprite;
}

/** Update sprite scale based on distance — keep readable. */
export function updateSpriteScale(
  sprite: THREE.Sprite,
  camera: THREE.Camera,
  worldHeight = 1
): void {
  const distance = camera.position.distanceTo(sprite.getWorldPosition(new THREE.Vector3()));
  const scale = distance * 0.02;
  sprite.scale.set(scale * (sprite.scale.x / sprite.scale.y), scale, 1);
}

/** Create a name tag sprite — small label above object. */
export function createNameTag(
  name: string,
  options: { color?: string; fontSize?: number } = {}
): THREE.Sprite {
  return createTextSprite(name, {
    fontSize: options.fontSize ?? 24,
    color: options.color ?? "#ffffff",
    backgroundColor: "rgba(0,0,0,0.5)",
    padding: 8,
  });
}

/** Create a speech bubble sprite. */
export function createSpeechBubble(
  text: string,
  options: { tail?: boolean; color?: string } = {}
): THREE.Sprite {
  const sprite = createTextSprite(text, {
    fontSize: 36,
    color: options.color ?? "#000000",
    backgroundColor: "#ffffff",
    padding: 20,
  });

  // Add tail if requested — draw triangle on canvas
  if (options.tail) {
    const material = sprite.material as THREE.SpriteMaterial;
    const texture = material.map;
    if (texture && texture.image) {
      const canvas = texture.image as HTMLCanvasElement;
      const ctx = canvas.getContext("2d")!;
      // Draw tail triangle
      ctx.fillStyle = "#ffffff";
      ctx.beginPath();
      ctx.moveTo(canvas.width / 2 - 10, canvas.height);
      ctx.lineTo(canvas.width / 2 + 10, canvas.height);
      ctx.lineTo(canvas.width / 2, canvas.height + 15);
      ctx.closePath();
      ctx.fill();
      texture.needsUpdate = true;
    }
  }

  return sprite;
}

/** Create a 3D text with outline. */
export function createOutlinedText(
  text: string,
  font: any,
  options: { size?: number; color?: number; outlineColor?: number; outlineWidth?: number } = {}
): THREE.Group {
  const group = new THREE.Group();
  const {
    size = 1,
    color = 0xffffff,
    outlineColor = 0x000000,
    outlineWidth = 0.05,
  } = options;

  // Main text
  const mainGeo = create3DText(text, font, { size });
  const mainMat = new THREE.MeshBasicMaterial({ color });
  const mainMesh = new THREE.Mesh(mainGeo, mainMat);
  group.add(mainMesh);

  // Outline — slightly larger, behind
  const outlineGeo = create3DText(text, font, {
    size: size + outlineWidth,
    bevelEnabled: true,
    bevelThickness: outlineWidth,
    bevelSize: outlineWidth,
  });
  const outlineMat = new THREE.MeshBasicMaterial({ color: outlineColor });
  const outlineMesh = new THREE.Mesh(outlineGeo, outlineMat);
  outlineMesh.position.z = -0.01;
  group.add(outlineMesh);

  return group;
}
