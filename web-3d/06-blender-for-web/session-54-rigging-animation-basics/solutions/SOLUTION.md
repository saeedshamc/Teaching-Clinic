# راه‌حل تمرین‌های جلسهٔ ۵۴

## ۱. Simple rig

```python
armature = create_armature()
# Creates: Root, Spine, Head, Arm.L/R, Leg.L/R
```

## ۲. Walk

```python
create_keyframe_animation(armature, "Walk")
# 24 frames, sinusoidal bone rotation
```

## ۳. Shape keys

```python
create_shape_key(head, "Smile", 0.0)
animate_shape_key(head, "Smile", 1, 48)
# Value 0→1 creates smile morph
```

## ۴. Multi-action

```python
for action_name in ["Walk", "Idle", "Jump"]:
    create_keyframe_animation(armature, action_name)
# Each becomes separate glTF animation
```

## ۵. IK rig

```python
# Add IK constraint to foot bone
target = create_empty("IK_Target")
ik = foot.constraints.new('IK')
ik.target = target
```

## ۶. Facial rig

```python
shape_keys = ["blink", "smile", "frown", "jaw_open", "mouth_open"]
for key in shape_keys:
    create_shape_key(head, key, 0.0)
```

## ۷. Mixamo

```python
# Use standard bone names
BONE_NAMES = ["mixamorig:Hips", "mixamorig:Spine", ...]
# Parent mesh to armature
# Skin weights automatic
```

## 8. Retargeting

```python
# Copy action to different armature
# Adjust for bone name differences
# Bake to new action
```
