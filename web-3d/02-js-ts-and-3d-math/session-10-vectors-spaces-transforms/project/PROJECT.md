# پروژهٔ جلسهٔ ۱۰ — Mini Scene Graph

یک hierarchy ساده بسازید: `Robot` (root) → `Torso` → `Head` و `Arm_L`, `Arm_R`. هر part یک local offset دارد. متد `worldPosition(name)` باید position(world) هر part را برگرداند.

## اجرا

```bash
cd web-3d/02-js-ts-and-3d-math/session-10-vectors-spaces-transforms
npx vitest run src/transforms.test.ts
```

## راهنما

از `SceneNode` موجود استفاده کنید. Robot در origin، Torso در (0,1,0)، Head در (0,0.5,0) نسبت به Torso.
