# پروژهٔ جلسهٔ ۵۱ — UV Unwrapping

۳ object را UV unwrap کنید:
- Cube با smart project
- Cylinder با cylinder projection
- Sphere با smart project

Check UV coverage و export به GLB.

## اجرا

```bash
blender -b -P src/uv_unwrap.py
cd web-3d && npx vitest run 06-blender-for-web/session-51-uv-unwrapping/src/uv_helpers.test.ts
```
