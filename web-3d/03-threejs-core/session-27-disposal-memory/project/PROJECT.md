# پروژهٔ جلسهٔ ۲۷ — Memory Leak Hunter

یک scene بسازید که cubes را continuous spawn کند. یک panel نشان دهد:
- renderer.info.memory.geometries
- renderer.info.memory.textures
- تعداد objects در scene

سپس disposal را اضافه کنید و memory graph را قبل/بعد مقایسه کنید.

## اجرا

```bash
cd web-3d
npx vitest run 03-threejs-core/session-27-disposal-memory/src/memory.test.ts
```
