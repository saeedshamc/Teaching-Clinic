# پروژهٔ جلسهٔ ۴۹ — Blender Setup

یک Blender project بسازید:
- یک simple scene (ground + object)
- PBR material روی object
- glTF export
- Load در Three.js و verify

## اجرا

```bash
# Manual — Blender required
blender -b -P src/blender_basics.py

# Verify script structure
cd web-3d && npx vitest run 06-blender-for-web/session-49-blender-basics-interface/src/blender-basics.test.ts
```
