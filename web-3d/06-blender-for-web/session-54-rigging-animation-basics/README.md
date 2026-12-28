# جلسهٔ ۵۴ — Rigging و Animation Basics

## اهداف

- Armatures و bones برای character rigging.
- Keyframe animation.
- Shape keys برای morph targets.
- glTF animation export.

## پیش‌نیاز

جلسهٔ ۵۳ (lighting), جلسهٔ ۴۲ (loading animations)

## مدت

۲ ساعت

## ⚠️ Verification Status

Blender نصب نیست — اسکریپت‌ها ارائه شده، manual verification لازم.

## تئوری

### Armature Structure

```
Root
├── Hips
│   ├── Spine
│   │   ├── Chest
│   │   │   ├── Neck → Head
│   │   │   ├── Arm.L → Forearm.L → Hand.L
│   │   │   └── Arm.R → Forearm.R → Hand.R
│   ├── Thigh.L → Shin.L → Foot.L
│   └── Thigh.R → Shin.R → Foot.R
```

### Keyframe Animation

- Insert keyframes at specific frames.
- Blender interpolates between them.
- Export as glTF animations.

### Shape Keys (Morph Targets)

- Vertex-level deformation.
- For facial animation, expressions.
- Export as morph targets in glTF.

### Export Modes

| Mode | Use For |
|---|---|
| ACTIONS | Multiple animations |
| ACTIVE_ACTIONS | Single animation |
| NLA_TRACKS | Complex layering |
| SCENE | All scene animations |

## کد مهم

```python
# Create armature
arm_data = bpy.data.armatures.new("Armature")
arm_obj = bpy.data.objects.new("Armature", arm_data)

# Add bones
bone = arm_data.edit_bones.new("Spine")
bone.head = (0, 0, 1)
bone.tail = (0, 0, 2)

# Keyframe animation
bone.rotation_euler[0] = 0.5
bone.keyframe_insert("rotation_euler", frame=1)
bone.rotation_euler[0] = -0.5
bone.keyframe_insert("rotation_euler", frame=24)

# Shape keys
obj.shape_key_add(name="Smile")
key.value = 1.0
```

## اشتباهات رایج

- ❌ Bones بدون proper hierarchy → broken deformation.
- ❌ Keyframes بدون easing → robotic motion.
- ❌ Shape keys بدون Basis → export issues.
- ❌ فراموش export_animations=True.

## Design Notes

- Rig برای characters — bones control mesh.
- Shape keys برای faces — subtle expressions.
- Keyframe density — balance quality vs file size.
- Test در Three.js — verify animation plays.

## جمع‌بندی

- Armature = skeleton for animation.
- Keyframes = pose changes over time.
- Shape keys = morph targets for faces.
- glTF exports all as animations/morphs.

## جلسهٔ بعد

جلسهٔ ۵۵ — Geometry Nodes Basics.

## لینک‌ها

- جلسهٔ ۵۵ — geometry nodes
- جلسهٔ ۴۲ — loading animations
- جلسهٔ ۵۳ — lighting/baking
