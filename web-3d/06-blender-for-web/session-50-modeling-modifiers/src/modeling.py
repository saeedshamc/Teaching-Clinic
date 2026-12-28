"""Blender modeling and modifiers for web assets — headless script.

Run: blender -b -P modeling_modifiers.py
"""

import bpy
import math


def clear_scene():
    bpy.ops.object.select_all(action='SELECT')
    bpy.ops.object.delete(use_global=False)


def create_table():
    """Create a table using modifiers — top + legs."""
    # Table top
    bpy.ops.mesh.primitive_cube_add(size=1, location=(0, 0, 0.75))
    top = bpy.context.active_object
    top.name = "TableTop"
    top.scale = (1.5, 1.0, 0.05)
    bpy.ops.object.transform_apply(scale=True)

    # Add bevel modifier for rounded edges
    bevel = top.modifiers.new(name="Bevel", type='BEVEL')
    bevel.width = 0.02
    bevel.segments = 3

    # Legs — use array modifier
    bpy.ops.mesh.primitive_cylinder_add(radius=0.05, depth=0.75, location=(0, 0, 0.375))
    leg = bpy.context.active_object
    leg.name = "TableLeg"

    # Array modifier for 4 legs
    array = leg.modifiers.new(name="LegArray", type='ARRAY')
    array.count = 4
    array.use_relative_offset = True
    array.relative_offset_displace = (1.0, 1.0, 0)
    # Actually need 4 corners — use two arrays or manual placement
    # Simpler: create 4 legs manually
    bpy.data.objects.remove(leg)

    for x in [-1.3, 1.3]:
        for y in [-0.8, 0.8]:
            bpy.ops.mesh.primitive_cylinder_add(radius=0.05, depth=0.75, location=(x, y, 0.375))
            l = bpy.context.active_object
            l.name = f"Leg_{x}_{y}"

    return top


def create_low_poly_tree():
    """Create a low-poly tree — trunk + foliage."""
    # Trunk — cylinder
    bpy.ops.mesh.primitive_cylinder_add(radius=0.15, depth=1.5, location=(0, 0, 0.75))
    trunk = bpy.context.active_object
    trunk.name = "TreeTrunk"

    # Foliage — icosphere
    bpy.ops.mesh.primitive_ico_sphere_add(radius=0.8, location=(0, 0, 2.0), subdivisions=1)
    foliage = bpy.context.active_object
    foliage.name = "TreeFoliage"
    foliage.scale = (1, 1, 1.3)

    return trunk, foliage


def create_arch():
    """Create an arch using curve + bevel."""
    # Curve for arch shape
    curve_data = bpy.data.curves.new(name="ArchCurve", type='CURVE')
    curve_data.dimensions = '3D'
    curve_data.resolution_u = 2

    spline = curve_data.splines.new('BEZIER')
    spline.bezier_points.add(2)

    # Arch points
    pts = [(-1, 0, 0), (0, 0, 1), (1, 0, 0)]
    for i, pt in enumerate(pts):
        spline.bezier_points[i].co = pt
        spline.bezier_points[i].handle_left_type = 'AUTO'
        spline.bezier_points[i].handle_right_type = 'AUTO'

    obj = bpy.data.objects.new("Arch", curve_data)
    bpy.context.collection.objects.link(obj)

    # Bevel for thickness
    curve_data.bevel_depth = 0.1
    curve_data.bevel_resolution = 2

    # Convert to mesh for export
    bpy.context.view_layer.objects.active = obj
    obj.select_set(True)
    bpy.ops.object.convert(target='MESH')
    obj.select_set(False)

    return obj


def apply_all_modifiers(obj):
    """Apply all modifiers — required for export."""
    bpy.context.view_layer.objects.active = obj
    for mod in obj.modifiers:
        try:
            bpy.ops.object.modifier_apply(modifier=mod.name)
        except Exception as e:
            print(f"Could not apply {mod.name}: {e}")


def verify_mesh_stats():
    """Print mesh statistics."""
    for obj in bpy.context.scene.objects:
        if obj.type == 'MESH':
            verts = len(obj.data.vertices)
            faces = len(obj.data.polygons)
            print(f"{obj.name}: {verts} verts, {faces} faces")


def export_gltf(filepath="models.glb"):
    """Export all meshes."""
    # Apply modifiers first
    for obj in bpy.context.scene.objects:
        if obj.type == 'MESH' and obj.modifiers:
            apply_all_modifiers(obj)

    bpy.ops.export_scene.gltf(
        filepath=filepath,
        export_format='GLB',
        export_apply=True,
        export_yup=True,
    )
    print(f"Exported {filepath}")


def main():
    print("=== Modeling & Modifiers ===")
    clear_scene()

    # Create objects
    table = create_table()
    trunk, foliage = create_low_poly_tree()
    arch = create_arch()

    verify_mesh_stats()
    export_gltf("web_models.glb")
    print("Done.")


if __name__ == "__main__":
    main()
