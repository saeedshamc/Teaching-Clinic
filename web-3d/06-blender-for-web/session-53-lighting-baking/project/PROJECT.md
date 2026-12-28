# پروژهٔ جلسهٔ ۵۳ — Lit Scene

یک lit scene بسازید:
- Ground plane + cube
- Three-point lighting
- AO bake برای cube
- Export به GLB

## اجرا

```bash
blender -b -P src/lighting.py
cd web-3d && npx vitest run 06-blender-for-web/session-53-lighting-baking/src/lighting_helpers.test.ts
```
