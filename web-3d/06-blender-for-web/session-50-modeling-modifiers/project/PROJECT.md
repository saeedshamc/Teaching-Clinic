# پروژهٔ جلسهٔ ۵۰ — Web-Ready Models

۳ model بسازید:
- Table با bevel modifier
- Low-poly tree
- Simple fence با array

Export به GLB و load در Three.js.

## اجرا

```bash
blender -b -P src/modeling.py
cd web-3d && npx vitest run 06-blender-for-web/session-50-modeling-modifiers/src/modeling.test.ts
```
