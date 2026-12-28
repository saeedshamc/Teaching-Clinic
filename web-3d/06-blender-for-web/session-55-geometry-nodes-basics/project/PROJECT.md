# پروژهٔ جلسهٔ ۵۵ — Procedural Scene

یک procedural scene بسازید:
- Forest با scattered trees
- Fence along a path
- Terrain با noise displacement

Export به GLB.

## اجرا

```bash
blender -b -P src/geometry_nodes.py
cd web-3d && npx vitest run 06-blender-for-web/session-55-geometry-nodes-basics/src/geo_nodes_helpers.test.ts
```
