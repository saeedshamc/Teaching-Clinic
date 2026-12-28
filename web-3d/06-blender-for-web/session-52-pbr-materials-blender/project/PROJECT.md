# پروژهٔ جلسهٔ ۵۲ — PBR Material Library

۵ material بسازید:
- Metal (metallic=1, roughness=0.3)
- Plastic (metallic=0, roughness=0.6)
- Glass (roughness=0.1, ior=1.5)
- Fabric (roughness=0.9)
- Gold (metallic=1, gold color)

هر کدام را روی sphere بگذارید و export کنید.

## اجرا

```bash
blender -b -P src/pbr_materials.py
cd web-3d && npx vitest run 06-blender-for-web/session-52-pbr-materials-blender/src/pbr_helpers.test.ts
```
