"""Lighting setup and baking for web assets — headless script.

Run: blender -b -P lighting_baking.py
"""

import bpy
import math


def clear_scene():
    bpy.ops.object.select_all(action='SELECT')
    bpy.ops.object.delete(use_global=False)


def setup_world_lighting(strength=1.0, color=(0.8, 0.8, 0.8, 1)):
    """Setup world/environment lighting."""
    world = bpy.data.worlds.get("World")
    if not world:
        world = bpy.data.worlds.new("World")
        bpy.context.scene.world = world

    world.use_nodes = True
    bg = world.node_tree.nodes.get("Background")
    if bg:
        bg.inputs[0].default_value = color
        bg.inputs[1].default_value = strength

    return world


def create_sun_light(name="Sun", energy=3.0, angle=0.1, color=(1.0, 0.95, 0.9, 1)):
    """Create a sun light for directional lighting."""
    data = bpy.data.lights.new(name=name, type='SUN')
    data.energy = energy
    data.angle = angle
    data.color = color

    obj = bpy.data.objects.new(name, data)
    bpy.context.collection.objects.link(obj)
    obj.rotation_euler = (math.radians(45), math.radians(30), 0)

    return obj


def create_area_light(name="Area", energy=100, size=5, location=(0, 0, 5)):
    """Create an area light for soft lighting."""
    data = bpy.data.lights.new(name=name, type='AREA')
    data.energy = energy
    data.shape = 'DISK'
    data.size = size

    obj = bpy.data.objects.new(name, data)
    bpy.context.collection.objects.link(obj)
    obj.location = location

    return obj


def create_point_light(name="Point", energy=100, location=(0, 0, 3)):
    """Create a point light."""
    data = bpy.data.lights.new(name=name, type='POINT')
    data.energy = energy
    data.shadow_soft_size = 0.5

    obj = bpy.data.objects.new(name, data)
    bpy.context.collection.objects.link(obj)
    obj.location = location

    return obj


def setup_three_point_lighting(subject_location=(0, 0, 0)):
    """Classic three-point lighting setup."""
    # Key light — main light
    key = create_area_light("KeyLight", energy=200, size=5,
                           location=(3, -3, 5))
    key.rotation_euler = (math.radians(45), math.radians(-30), 0)

    # Fill light — softer, opposite side
    fill = create_area_light("FillLight", energy=100, size=4,
                            location=(-3, -2, 3))
    fill.rotation_euler = (math.radians(60), math.radians(30), 0)

    # Rim light — behind subject
    rim = create_area_light("RimLight", energy=150, size=3,
                           location=(0, 3, 4))
    rim.rotation_euler = (math.radians(30), math.radians(180), 0)

    return key, fill, rim


def create_test_scene():
    """Create a scene for lighting/baking tests."""
    # Ground plane
    bpy.ops.mesh.primitive_plane_add(size=10, location=(0, 0, 0))
    ground = bpy.context.active_object
    ground.name = "Ground"

    # Material
    mat = bpy.data.materials.new(name="GroundMat")
    mat.use_nodes = True
    bsdf = mat.node_tree.nodes["Principled BSDF"]
    bsdf.inputs["Base Color"].default_value = (0.3, 0.3, 0.3, 1)
    bsdf.inputs["Roughness"].default_value = 0.8
    ground.data.materials.append(mat)

    # Cube subject
    bpy.ops.mesh.primitive_cube_add(size=1, location=(0, 0, 0.5))
    cube = bpy.context.active_object
    cube.name = "Subject"

    cube_mat = bpy.data.materials.new(name="SubjectMat")
    cube_mat.use_nodes = True
    bsdf = cube_mat.node_tree.nodes["Principled BSDF"]
    bsdf.inputs["Base Color"].default_value = (0.8, 0.2, 0.2, 1)
    bsdf.inputs["Roughness"].default_value = 0.5
    cube.data.materials.append(cube_mat)

    # UV unwrap for baking
    bpy.context.view_layer.objects.active = cube
    cube.select_set(True)
    bpy.ops.object.mode_set(mode='EDIT')
    bpy.ops.mesh.select_all(action='SELECT')
    bpy.ops.uv.smart_project(angle_limit=1.15, island_margin=0.02)
    bpy.ops.object.mode_set(mode='OBJECT')
    cube.select_set(False)

    # Ground UV unwrap
    bpy.context.view_layer.objects.active = ground
    ground.select_set(True)
    bpy.ops.object.mode_set(mode='EDIT')
    bpy.ops.mesh.select_all(action='SELECT')
    bpy.ops.uv.smart_project(angle_limit=1.15, island_margin=0.02)
    bpy.ops.object.mode_set(mode='OBJECT')
    ground.select_set(False)

    return ground, cube


def setup_bake_settings(samples=64, margin=16):
    """Configure bake settings."""
    scene = bpy.context.scene
    scene.render.engine = 'BLENDER_EEVEE_NEXT'  # or CYCLES for quality
    scene.render.bake.margin = margin
    scene.render.bake.use_clear = True

    # For Cycles (higher quality)
    # scene.render.engine = 'CYCLES'
    # scene.cycles.samples = samples


def bake_ambient_occlusion(obj, filepath="ao.png"):
    """Bake ambient occlusion to texture."""
    bpy.context.view_layer.objects.active = obj
    obj.select_set(True)

    # Create image for baking
    img = bpy.data.images.new("AO_Bake", width=1024, height=1024)
    img.colorspace_settings.name = 'Non-Color'

    # Assign to UV
    mat = obj.data.materials[0]
    mat.use_nodes = True
    nodes = mat.node_tree.nodes
    tex_node = nodes.new('ShaderNodeTexImage')
    tex_node.image = img
    nodes.active = tex_node

    # Bake settings
    scene = bpy.context.scene
    scene.render.engine = 'CYCLES'
    scene.cycles.samples = 64

    bpy.ops.object.bake(type='AO', margin=16)

    # Save
    img.filepath_raw = filepath
    img.file_format = 'PNG'
    img.save()

    print(f"AO baked to {filepath}")


def bake_diffuse(obj, filepath="diffuse.png"):
    """Bake diffuse (base color + lighting)."""
    bpy.context.view_layer.objects.active = obj
    obj.select_set(True)

    img = bpy.data.images.new("Diffuse_Bake", width=1024, height=1024)
    img.colorspace_settings.name = 'sRGB'

    mat = obj.data.materials[0]
    mat.use_nodes = True
    nodes = mat.node_tree.nodes
    tex_node = nodes.new('ShaderNodeTexImage')
    tex_node.image = img
    nodes.active = tex_node

    scene = bpy.context.scene
    scene.render.engine = 'CYCLES'
    scene.cycles.samples = 128

    bpy.ops.object.bake(type='DIFFUSE', margin=16)

    img.filepath_raw = filepath
    img.file_format = 'PNG'
    img.save()

    print(f"Diffuse baked to {filepath}")


def verify_scene():
    """Print scene info."""
    print("=== Scene Verification ===")
    print(f"Objects: {len(bpy.context.scene.objects)}")
    print(f"Lights: {len([o for o in bpy.context.scene.objects if o.type == 'LIGHT'])}")
    print(f"Cameras: {len([o for o in bpy.context.scene.objects if o.type == 'CAMERA'])}")
    print(f"Materials: {len(bpy.data.materials)}")


def export_gltf(filepath="lit_scene.glb"):
    """Export scene."""
    bpy.ops.export_scene.gltf(
        filepath=filepath,
        export_format='GLB',
        export_apply=True,
        export_yup=True,
        export_lights=False,  # Don't export lights — handle in Three.js
    )
    print(f"Exported {filepath}")


def main():
    print("=== Lighting & Baking ===")
    clear_scene()

    # Setup lighting
    setup_world_lighting(strength=0.5)
    setup_three_point_lighting()

    # Create scene
    ground, cube = create_test_scene()
    setup_bake_settings()

    # Bake (optional — requires Cycles)
    # bake_ambient_occlusion(cube, "cube_ao.png")
    # bake_ambient_occlusion(ground, "ground_ao.png")

    verify_scene()
    export_gltf()
    print("Done.")


if __name__ == "__main__":
    main()
