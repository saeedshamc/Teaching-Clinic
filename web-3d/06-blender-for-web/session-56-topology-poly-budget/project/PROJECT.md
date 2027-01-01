# پروژهٔ جلسهٔ ۵۶ — Optimized Asset

یک high-poly mesh را optimize کنید:
- Analyze topology
- Decimate تا budget
- Generate ۳ LOD levels
- Export به GLB

## اجرا

```bash
blender -b -P src/topology.py
cd web-3d && npx vitest run 06-blender-for-web/session-56-topology-poly-budget/src/topology_helpers.test.ts
```
