# راه‌حل تمرین‌های جلسهٔ ۱۲

## ۱. Color lerp

```ts
function lerpColor(c1: string, c2: string, t: number): string {
  const n1 = parseInt(c1.slice(1), 16);
  const n2 = parseInt(c2.slice(1), 16);
  const r = Math.round(lerp((n1 >> 16) & 0xff, (n2 >> 16) & 0xff, t));
  const g = Math.round(lerp((n1 >> 8) & 0xff, (n2 >> 8) & 0xff, t));
  const b = Math.round(lerp(n1 & 0xff, n2 & 0xff, t));
  return `#${((r << 16) | (g << 8) | b).toString(16).padStart(6, "0")}`;
}
```

## ۲. Ping-pong

```ts
function pingPong(t: number, duration: number): number {
  const cycle = (t % (duration * 2)) / duration;
  return cycle < 1 ? cycle : 2 - cycle;
}
```

## ۳. Catmull-Rom easing

```ts
function catmullRom(p0: number, p1: number, p2: number, p3: number, t: number): number {
  const t2 = t * t, t3 = t2 * t;
  return 0.5 * ((2 * p1) + (-p0 + p2) * t +
    (2 * p0 - 5 * p1 + 4 * p2 - p3) * t2 +
    (-p0 + 3 * p1 - 3 * p2 + p3) * t3);
}
```

## ۴. Vector spring

```ts
class Vec3Spring {
  private springs = [new Spring(0), new Spring(0), new Spring(0)];
  setTarget(x: number, y: number, z: number) {
    this.springs[0].setTarget(x);
    this.springs[1].setTarget(y);
    this.springs[2].setTarget(z);
  }
  update(dt: number) {
    return new Vec3(
      this.springs[0].update(dt),
      this.springs[1].update(dt),
      this.springs[2].update(dt)
    );
  }
}
```

## ۵. Timeline

```ts
interface Tween { start: number; duration: number; ease: (t:number)=>number; update:(t:number)=>void; }
class Timeline {
  private tweens: Tween[] = [];
  add(duration: number, ease: (t:number)=>number, update: (t:number)=>void, delay = 0) {
    this.tweens.push({ start: delay, duration, ease, update });
  }
  play(totalTime: number) {
    for (const tw of this.tweens) {
      const local = (totalTime - tw.start) / tw.duration;
      if (local >= 0 && local <= 1) tw.update(tw.ease(clamp01(local)));
    }
  }
}
```

## ۶. Scroll progress

```ts
function scrollProgress(scrollY: number, elementTop: number, elementHeight: number, viewportHeight: number): number {
  const elementBottom = elementTop + elementHeight;
  const start = elementBottom - viewportHeight; // when element enters bottom
  const end = elementTop; // when element leaves top
  return clamp01(inverseLerp(start, end, scrollY));
}
```

## ۷. Physics camera

```ts
class SpringCamera {
  private yaw = new Spring(0);
  private pitch = new Spring(0);
  private radius = new Spring(10);

  update(dt: number, targetYaw: number, targetPitch: number, targetRadius: number) {
    this.yaw.setTarget(targetYaw);
    this.pitch.setTarget(targetPitch);
    this.radius.setTarget(targetRadius);
    return {
      yaw: this.yaw.update(dt),
      pitch: this.pitch.update(dt),
      radius: this.radius.update(dt),
    };
  }
}
```
