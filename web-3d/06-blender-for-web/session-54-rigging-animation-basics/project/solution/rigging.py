"""Rigging and animation basics for web — armatures, keyframes, shape keys.

Run: blender -b -P rigging.py
"""

import bpy
import math


def clear_scene():
    bpy.ops.object.select_all(action='SELECT')
    bpy.ops.object.delete(use_global=False)


def create_armature(name="Armature"):
    """Create an armature for rigging."""
    arm_data = bpy.data.armatures.new(name)
    arm_obj = bpy.data.objects.new(name, arm_data)
    bpy.context.collection.objects.link(arm_obj)

    bpy.context.view_layer.objects.active = arm_obj
    bpy.ops.object.mode_set(mode='EDIT')

    # Create bones
    bones_data = [
        ("Root", (0, 0, 0), (0, 0, 1)),
        ("Spine", (0, 0, 1), (0, 0, 2)),
        ("Head", (0, 0, 2), (0, 0, 3)),
        ("Arm.L", (0.5, 0, 1.5), (0.5, 0, 2.5)),
        ("Arm.R", (-0.5, 0, 1.5), (-0.5, 0, 2.5)),
        ("Leg.L", (0.3, 0, 0), (0.3, 0, -1)),
        ("Leg.R", (-0.3, 0, 0), (-0.3, 0, -1)),
    ]

    for bone_name, head, tail in bones_data:
        bone = arm_data.edit_bones.new(bone_name)
        bone.head = head
        bone.tail = tail

    bpy.ops.object.mode_set(mode='OBJECT')
    return arm_obj


def create_simple_character():
    """Create a simple character mesh for rigging."""
    # Body
    bpy.ops.mesh.primitive_cube_add(size=1, location=(0, 0, 1.5))
    body = bpy.context.active_object
    body.name = "Body"
    body.scale = (0.5, 0.3, 0.8)
    bpy.ops.object.transform_apply(scale=True)

    # Head
    bpy.ops.mesh.primitive_uv_sphere_add(radius=0.3, location=(0, 0, 2.8))
    head = bpy.context.active_object
    head.name = "Head"

    return body, head


def parent_to_armature(mesh, armature, bone_name=None):
    """Parent mesh to armature with automatic weights."""
    bpy.context.view_layer.objects.active = armature
    armature.select_set(True)
    mesh.select_set(True)

    bpy.ops.object.parent_set(type='ARMATURE_AUTO')

    mesh.select_set(False)
    armature.select_set(False)


def create_keyframe_animation(armature, action_name="Walk"):
    """Create a simple walk animation."""
    bpy.context.view_layer.objects.active = armature
    armature.select_set(True)

    # Create action
    action = bpy.data.actions.new(action_name)
    armature.animation_data_create()
    armature.animation_data.action = action

    # Animate bones
    bones = ["Spine", "Arm.L", "Arm.R", "Leg.L", "Leg.R"]

    for frame in range(1, 25):  # 1 second at 24fps
        for bone_name in bones:
            bone = armature.pose.bones.get(bone_name)
            if not bone:
                continue

            # Simple sinusoidal animation
            phase = (frame / 24) * 2 * math.pi
            bone.rotation_mode = 'XYZ'

            if "Arm" in bone_name:
                bone.rotation_euler[0] = math.sin(phase) * 0.5
            elif "Leg" in bone_name:
                bone.rotation_euler[0] = math.sin(phase + math.pi) * 0.5
            elif "Spine" in bone_name:
                bone.rotation_euler[1] = math.sin(phase * 2) * 0.1

            bone.keyframe_insert("rotation_euler", frame=frame)

    armature.select_set(False)
    print(f"Animation '{action_name}' created — {len(bones)} bones animated")


def create_shape_key(obj, key_name="Basis", value=0.0):
    """Create a shape key for morph targets."""
    obj.shape_key_add(name=key_name)

    if key_name != "Basis":
        key = obj.data.shape_keys.key_blocks[key_name]
        key.value = value

    return obj.data.shape_keys.key_blocks[key_name] if key_name != "Basis" else None


def animate_shape_key(obj, key_name, start_frame, end_frame):
    """Animate a shape key."""
    key = obj.data.shape_keys.key_blocks.get(key_name)
    if not key:
        print(f"Shape key '{key_name}' not found")
        return

    # Set keyframes
    key.value = 0.0
    key.keyframe_insert("value", frame=start_frame)
    key.value = 1.0
    key.keyframe_insert("value", frame=end_frame)

    print(f"Shape key '{key_name}' animated {start_frame}-{end_frame}")


def export_animation_gltf(filepath="animated_character.glb"):
    """Export with animations."""
    bpy.ops.export_scene.gltf(
        filepath=filepath,
        export_format='GLB',
        export_apply=True,
        export_yup=True,
        export_animations=True,
        export_animation_mode='ACTIONS',
        export_force_sampling=True,  # Sample all animation
    )
    print(f"Exported {filepath}")


def verify_scene():
    """Print scene info."""
    print("=== Scene Verification ===")
    print(f"Objects: {len(bpy.context.scene.objects)}")
    print(f"Armatures: {len([o for o in bpy.context.scene.objects if o.type == 'ARMATURE'])}")
    print(f"Actions: {len(bpy.data.actions)}")
    for action in bpy.data.actions:
        print(f"  Action: {action.name}, frames: {action.frame_range[0]}-{action.frame_range[1]}")


def main():
    print("=== Rigging & Animation ===")
    clear_scene()

    # Create armature
    armature = create_armature()

    # Create character
    body, head = create_simple_character()

    # Parent to armature
    parent_to_armature(body, armature)
    parent_to_armature(head, armature)

    # Create animation
    create_keyframe_animation(armature, "Walk")

    # Shape keys for facial animation
    if head.data.shape_keys is None:
        head.shape_key_add(name="Basis")
    create_shape_key(head, "Smile", 0.0)
    animate_shape_key(head, "Smile", 1, 48)

    verify_scene()
    export_animation_gltf()
    print("Done.")


if __name__ == "__main__":
    main()
