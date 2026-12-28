import * as THREE from "three";

/** Advanced camera rigs and scroll-driven scenes. */

/** Camera rig — follows a target with smooth damping. */
export class CameraRig {
  camera: THREE.PerspectiveCamera;
  target = new THREE.Vector3();
  offset = new THREE.Vector3(0, 5, 10);
  damping = 5;

  constructor(camera: THREE.PerspectiveCamera) {
    this.camera = camera;
  }

  setTarget(x: number, y: number, z: number): void {
    this.target.set(x, y, z);
  }

  setOffset(x: number, y: number, z: number): void {
    this.offset.set(x, y, z);
  }

  update(delta: number): void {
    const desiredPos = this.target.clone().add(this.offset);
    this.camera.position.lerp(desiredPos, 1 - Math.exp(-this.damping * delta));
    this.camera.lookAt(this.target);
  }
}

/** Camera path — animate along a curve. */
export class CameraPath {
  private curve: THREE.CatmullRomCurve3;
  private duration: number;
  private elapsed = 0;
  private lookAt = new THREE.Vector3();

  constructor(points: THREE.Vector3[], duration = 10, lookAt = new THREE.Vector3(0, 0, 0)) {
    this.curve = new THREE.CatmullRomCurve3(points);
    this.duration = duration;
    this.lookAt.copy(lookAt);
  }

  update(delta: number, camera: THREE.Camera): void {
    this.elapsed += delta;
    const t = (this.elapsed % this.duration) / this.duration;
    const pos = this.curve.getPointAt(t);
    const tangent = this.curve.getTangentAt(t);

    camera.position.copy(pos);
    camera.lookAt(pos.clone().add(tangent));
  }

  reset(): void {
    this.elapsed = 0;
  }
}

/** Scroll-driven camera — maps scroll to camera position. */
export class ScrollCamera {
  private startPos: THREE.Vector3;
  private endPos: THREE.Vector3;
  private startTarget: THREE.Vector3;
  private endTarget: THREE.Vector3;
  private scrollProgress = 0;

  constructor(
    startPos: THREE.Vector3,
    endPos: THREE.Vector3,
    startTarget: THREE.Vector3,
    endTarget: THREE.Vector3
  ) {
    this.startPos = startPos;
    this.endPos = endPos;
    this.startTarget = startTarget;
    this.endTarget = endTarget;
  }

  setScroll(progress: number): void {
    this.scrollProgress = THREE.MathUtils.clamp(progress, 0, 1);
  }

  update(camera: THREE.Camera): void {
    const t = this.scrollProgress;
    camera.position.lerpVectors(this.startPos, this.endPos, t);

    const target = new THREE.Vector3().lerpVectors(this.startTarget, this.endTarget, t);
    camera.lookAt(target);
  }
}

/** Orbit camera with constraints. */
export class ConstrainedOrbit {
  camera: THREE.PerspectiveCamera;
  target = new THREE.Vector3();
  radius = 10;
  theta = 0; // horizontal angle
  phi = Math.PI / 4; // vertical angle

  minRadius = 3;
  maxRadius = 50;
  minPhi = 0.1;
  maxPhi = Math.PI / 2 - 0.1;

  constructor(camera: THREE.PerspectiveCamera) {
    this.camera = camera;
  }

  rotate(deltaTheta: number, deltaPhi: number): void {
    this.theta += deltaTheta;
    this.phi = THREE.MathUtils.clamp(this.phi + deltaPhi, this.minPhi, this.maxPhi);
  }

  zoom(delta: number): void {
    this.radius = THREE.MathUtils.clamp(this.radius + delta, this.minRadius, this.maxRadius);
  }

  update(): void {
    const x = this.radius * Math.sin(this.phi) * Math.sin(this.theta);
    const y = this.radius * Math.cos(this.phi);
    const z = this.radius * Math.sin(this.phi) * Math.cos(this.theta);

    this.camera.position.set(
      this.target.x + x,
      this.target.y + y,
      this.target.z + z
    );
    this.camera.lookAt(this.target);
  }
}

/** Cinematic camera — combines path + lookAt target. */
export class CinematicCamera {
  private path: CameraPath;
  private targetPath?: THREE.CatmullRomCurve3;
  private elapsed = 0;
  private duration: number;

  constructor(pathPoints: THREE.Vector3[], duration = 20, targetPoints?: THREE.Vector3[]) {
    this.path = new CameraPath(pathPoints, duration);
    this.duration = duration;
    if (targetPoints) {
      this.targetPath = new THREE.CatmullRomCurve3(targetPoints);
    }
  }

  update(delta: number, camera: THREE.Camera): void {
    this.elapsed += delta;
    const t = (this.elapsed % this.duration) / this.duration;

    const pos = this.path["curve"].getPointAt(t);
    camera.position.copy(pos);

    if (this.targetPath) {
      const target = this.targetPath.getPointAt(t);
      camera.lookAt(target);
    } else {
      camera.lookAt(0, 0, 0);
    }
  }
}

/** Camera shake — for impact effects. */
export class CameraShake {
  private intensity = 0;
  private duration = 0;
  private elapsed = 0;
  private frequency = 30;

  shake(intensity: number, duration: number): void {
    this.intensity = intensity;
    this.duration = duration;
    this.elapsed = 0;
  }

  update(delta: number, camera: THREE.Camera): void {
    if (this.elapsed >= this.duration) {
      this.intensity = 0;
      return;
    }

    this.elapsed += delta;
    const decay = 1 - this.elapsed / this.duration;
    const shake = this.intensity * decay;

    camera.position.x += (Math.random() - 0.5) * shake;
    camera.position.y += (Math.random() - 0.5) * shake;
    camera.position.z += (Math.random() - 0.5) * shake;
  }
}

/** FOV kick — for speed effects. */
export class FOVKick {
  private baseFOV: number;
  private currentFOV: number;
  private targetFOV: number;
  private speed = 5;

  constructor(camera: THREE.PerspectiveCamera, baseFOV = 60) {
    this.baseFOV = baseFOV;
    this.currentFOV = baseFOV;
    this.targetFOV = baseFOV;
    camera.fov = baseFOV;
  }

  kick(amount: number): void {
    this.targetFOV = this.baseFOV + amount;
  }

  update(delta: number, camera: THREE.PerspectiveCamera): void {
    this.currentFOV += (this.targetFOV - this.currentFOV) * (1 - Math.exp(-this.speed * delta));
    camera.fov = this.currentFOV;
    camera.updateProjectionMatrix();
  }
}
