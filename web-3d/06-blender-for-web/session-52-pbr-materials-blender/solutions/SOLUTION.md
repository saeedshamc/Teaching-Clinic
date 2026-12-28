# راه‌حل تمرین‌های جلسهٔ ۵۲

## ۱. Metal

```python
mat = create_material("Metal", (0.7,0.7,0.7), metallic=1.0, roughness=0.3)
```

## ۲. Glass

```python
mat = create_material("Glass", (0.9,0.9,0.9), roughness=0.1, ior=1.5)
# Add transmission if needed
bsdf.inputs["Transmission Weight"].default_value = 1.0
```

## ۳. Textured

```python
mat = create_material_with_textures("Textured", base_color_tex="albedo.png")
```

## ۴. Normal map

```python
# In create_material_with_textures:
normal_map = nodes.new('ShaderNodeNormalMap')
links.new(normal_tex.outputs["Color"], normal_map.inputs["Color"])
links.new(normal_map.outputs["Normal"], bsdf.inputs["Normal"])
```

## ۵. Multi-material

```python
# Assign different materials to faces
obj.data.materials.append(mat1)
obj.data.materials.append(mat2)
# Select faces, assign material index
```

## ۶. Emissive

```python
bsdf.inputs["Emission Color"].default_value = (1, 0, 0, 1)
bsdf.inputs["Emission Strength"].default_value = 5.0
```

## ۷. Procedural

```python
# Noise texture → ColorRamp → Base Color
noise = nodes.new('ShaderNodeTexNoise')
ramp = nodes.new('ShaderNodeValToRGB')
links.new(noise.outputs["Fac"], ramp.inputs["Fac"])
links.new(ramp.outputs["Color"], bsdf.inputs["Base Color"])
```

## 8. Library

```python
materials = {
    "metal": create_material("Metal", ...),
    "plastic": create_material("Plastic", ...),
    "glass": create_material("Glass", ...),
    # ... 10 materials
}
```
