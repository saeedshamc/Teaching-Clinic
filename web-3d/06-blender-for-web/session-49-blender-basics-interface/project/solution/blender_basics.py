"""Blender basics for web developers — headless setup and verification.

Run with: blender -b -P blender_basics.py
Blender not installed in dev environment — script provided for manual verification.
"""

import bpy
import sys
import os


def clear_scene():
    """Remove all objects from scene."""
    bpy.ops.object.select_all(action='SELECT')
    bpy.ops.object.delete(use_global=False)
    # Remove orphan data
    for block in bpy.data.meshes:
        if block.users == 0:
            bpy.data.meshes.remove(block)
    for block in bpy.data.materials:
        if block.users == 0:
            bpy.data.materials.remove(block)


def create_test_cube(name="TestCube", size=2.0, location=(0, 0, 0)):
    """Create a cube mesh programmatically — no UI needed."""
    bpy.ops.mesh.primitive_cube_add(size=size, location=location)
    obj = bpy.context.active_object
    obj.name = name
    return obj


def setup_web_export_settings():
    """Configure scene for web export."""
    scene = bpy.context.scene
    # Use glTF exporter defaults
    scene.render.fps = 30
    scene.frame_start = 1
    scene.frame_end = 250

    # World background — neutral for web
    world = bpy.data.worlds.get("World")
    if world:
        world.use_nodes = True
        bg = world.node_tree.nodes.get("Background")
        if bg:
            bg.inputs[0].default_value = (0.05, 0.05, 0.05, 1.0)
            bg.inputs[1].default_value = 1.0


def verify_scene():
    """Print scene stats for verification."""
    scene = bpy.context.scene
    objects = [o for o in scene.objects if o.type == 'MESH']
    print(f"=== Scene Verification ===")
    print(f"Objects: {len(scene.objects)}")
    print(f"Meshes: {len(objects)}")
    print(f"Materials: {len(bpy.data.materials)}")
    print(f"Cameras: {len([o for o in scene.objects if o.type == 'CAMERA'])}")
    print(f"Lights: {len([o for o in scene.objects if o.type == 'LIGHT'])}")
    for obj in objects:
        verts = len(obj.data.vertices)
        faces = len(obj.data.polygons)
        print(f"  {obj.name}: {verts} verts, {faces} faces")


def export_gltf(filepath="output.glb"):
    """Export scene as glTF binary for web."""
    bpy.ops.export_scene.gltf(
        filepath=filepath,
        export_format='GLB',
        export_apply=True,          # Apply modifiers
        export_animations=True,
        export_cameras=False,        # Don't export cameras for web
        export_lights=False,         # Don't export lights — handled in Three.js
        export_yup=True,             # Y-up (glTF standard)
        export_image_format='AUTO',
    )
    print(f"Exported to {filepath}")


def main():
    """Main entry point — run headless."""
    print("=== Blender Web Export Script ===")
    print(f"Blender version: {bpy.app.version_string}")

    clear_scene()
    setup_web_export_settings()

    # Create test geometry
    cube = create_test_cube("HeroCube", 2.0, (0, 0, 1))

    # Add simple material
    mat = bpy.data.materials.new(name="HeroMaterial")
    mat.use_nodes = True
    bsdf = mat.node_tree.nodes.get("Principled BSDF")
    if bsdf:
        bsdf.inputs["Base Color"].default_value = (0.8, 0.2, 0.2, 1.0)
        bsdf.inputs["Metallic"].default_value = 0.0
        bsdf.inputs["Roughness"].default_value = 0.5
    cube.data.materials.append(mat)

    verify_scene()
    export_gltf("test_export.glb")
    print("Done.")


if __name__ == "__main__":
    main()
