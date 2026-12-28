# جلسهٔ ۵۲ — PBR Materials در Blender

## اهداف

- Principled BSDF برای web-ready materials.
- Texture inputs: base color، normal، roughness، metallic.
- Blender → glTF material mapping.
- Web compatibility checks.

## پیش‌نیاز

جلسهٔ ۵۱ (uv-unwrapping), جلسهٔ ۲۹ (pbr-materials)

## مدت

۲ ساعت

## ⚠️ Verification Status

Blender نصب نیست — اسکریپت‌ها ارائه شده، manual verification لازم.

## تئوری

### Principled BSDF

Blender's main PBR shader — maps to glTF:

| Blender Input | glTF Property |
|---|---|
| Base Color | baseColorFactor |
| Metallic | metallicFactor |
| Roughness | roughnessFactor |
| IOR | ior extension |
| Normal | normalTexture |
| Emission | emissiveFactor |
| Alpha | alphaMode |

### Material Presets

| Material | Metallic | Roughness | Color |
|---|---|---|---|
| Metal | 1.0 | 0.3 | Gray |
| Plastic | 0.0 | 0.6 | Colored |
| Glass | 0.0 | 0.1 | IOR 1.5 |
| Fabric | 0.0 | 0.9 | Matte |
| Gold | 1.0 | 0.25 | Gold color |

### Texture Inputs

```python
# Base color texture
tex_node = nodes.new('ShaderNodeTexImage')
tex_node.image = bpy.data.images.load("albedo.png")
links.new(tex_node.outputs["Color"], bsdf.inputs["Base Color"])

# Normal map
normal_map = nodes.new('ShaderNodeNormalMap')
links.new(normal_node.outputs["Color"], normal_map.inputs["Color"])
links.new(normal_map.outputs["Normal"], bsdf.inputs["Normal"])
```

## کد مهم

```python
# Create PBR material
mat = bpy.data.materials.new(name="Metal")
mat.use_nodes = True
bsdf = mat.node_tree.nodes["Principled BSDF"]
bsdf.inputs["Base Color"].default_value = (0.7, 0.7, 0.7, 1)
bsdf.inputs["Metallic"].default_value = 1.0
bsdf.inputs["Roughness"].default_value = 0.3
```

## اشتباهات رایج

- ❌ Non-Principled shaders → export issues.
- ❌ Transmission بدون extension → not supported.
- ❌ Color space غلط → washed out textures.
- ❌ فراموش sRGB برای color textures.

## Design Notes

- PBR = physically accurate — consistent across lighting.
- Metallic/roughness workflow — industry standard.
- Textures برای detail — not just flat colors.
- Test در Three.js — verify export.

## جمع‌بندی

- Principled BSDF = PBR standard.
- Textures برای realistic materials.
- Blender → glTF mapping automatic.

## جلسهٔ بعد

جلسهٔ ۵۳ — Lighting و Baking.

## لینک‌ها

- جلسهٔ ۲۹ — pbr-materials-deep
- جلسهٔ ۵۱ — uv-unwrapping
- جلسهٔ ۵۳ — lighting/baking
