"""UV unwrapping helpers for web-ready assets — headless script.

Run: blender -b -P uv_unwrapping.py
"""

import bpy
import bmesh
import math


def clear_scene():
    bpy.ops.object.select_all(action='SELECT')
    bpy.ops.object.delete(use_global=False)


def create_cube():
    """Create a cube for UV testing."""
    bpy.ops.mesh.primitive_cube_add(size=2)
    return bpy.context.active_object


def smart_uv_unwrap(obj, angle_limit=66.0, island_margin=0.02):
    """Smart UV project — automatic unwrapping."""
    bpy.context.view_layer.objects.active = obj
    obj.select_set(True)

    bpy.ops.object.mode_set(mode='EDIT')
    bpy.ops.mesh.select_all(action='SELECT')

    # Smart UV project
    bpy.ops.uv.smart_project(
        angle_limit=math.radians(angle_limit),
        island_margin=island_margin,
    )

    bpy.ops.object.mode_set(mode='OBJECT')
    obj.select_set(False)
    print(f"Smart UV unwrap applied to {obj.name}")


def cube_project_uv(obj):
    """Cube projection — good for hard surfaces."""
    bpy.context.view_layer.objects.active = obj
    obj.select_set(True)

    bpy.ops.object.mode_set(mode='EDIT')
    bpy.ops.mesh.select_all(action='SELECT')

    # Cube projection
    bpy.ops.uv.cube_project(cube_size=1.0)

    bpy.ops.object.mode_set(mode='OBJECT')
    obj.select_set(False)
    print(f"Cube projection applied to {obj.name}")


def cylinder_unwrap(obj):
    """Cylinder unwrap — good for cylindrical objects."""
    bpy.context.view_layer.objects.active = obj
    obj.select_set(True)

    bpy.ops.object.mode_set(mode='EDIT')
    bpy.ops.mesh.select_all(action='SELECT')

    # Cylinder projection
    bpy.ops.uv.cylinder_project(direction='ALIGN_TO_OBJECT',
                                 radius=1.0, correct_aspect=True)

    bpy.ops.object.mode_set(mode='OBJECT')
    obj.select_set(False)
    print(f"Cylinder unwrap applied to {obj.name}")


def mark_seams(obj, edge_indices=None):
    """Mark seams for manual unwrapping."""
    bpy.context.view_layer.objects.active = obj
    obj.select_set(True)

    bpy.ops.object.mode_set(mode='EDIT')
    bpy.ops.mesh.select_mode(type='EDGE')

    if edge_indices:
        bpy.ops.mesh.select_all(action='DESELECT')
        for idx in edge_indices:
            obj.data.edges[idx].select = True
    else:
        bpy.ops.mesh.select_all(action='SELECT')

    bpy.ops.mesh.mark_seam()
    bpy.ops.object.mode_set(mode='OBJECT')
    obj.select_set(False)
    print(f"Seams marked on {obj.name}")


def unwrap_with_seams(obj):
    """Unwrap using existing seams."""
    bpy.context.view_layer.objects.active = obj
    obj.select_set(True)

    bpy.ops.object.mode_set(mode='EDIT')
    bpy.ops.mesh.select_all(action='SELECT')

    bpy.ops.uv.unwrap(method='ANGLE_BASED', margin=0.02)

    bpy.ops.object.mode_set(mode='OBJECT')
    obj.select_set(False)
    print(f"Unwrapped {obj.name} with seams")


def pack_uv_islands(obj, margin=0.02):
    """Pack UV islands efficiently."""
    bpy.context.view_layer.objects.active = obj
    obj.select_set(True)

    # Select UV editor
    for area in bpy.context.screen.areas:
        if area.type == 'IMAGE_EDITOR':
            bpy.context.area = area
            break

    bpy.ops.object.mode_set(mode='EDIT')
    bpy.ops.mesh.select_all(action='SELECT')

    # Pack islands
    bpy.ops.uv.pack_islands(margin=margin, rotate=True, scale=True)

    bpy.ops.object.mode_set(mode='OBJECT')
    obj.select_set(False)
    print(f"UV islands packed for {obj.name}")


def check_uv_stats(obj):
    """Check UV coverage and quality."""
    mesh = obj.data
    if not mesh.uv_layers:
        print(f"{obj.name}: No UV layers")
        return

    uv_layer = mesh.uv_layers.active.data
    if not uv_layer:
        print(f"{obj.name}: Empty UV layer")
        return

    # Calculate UV bounds
    min_u = min(v.uv.x for v in uv_layer)
    max_u = max(v.uv.x for v in uv_layer)
    min_v = min(v.uv.y for v in uv_layer)
    max_v = max(v.uv.y for v in uv_layer)

    coverage_u = max_u - min_u
    coverage_v = max_v - min_v

    print(f"{obj.name} UV stats:")
    print(f"  U range: {min_u:.3f} to {max_u:.3f} (coverage: {coverage_u:.1%})")
    print(f"  V range: {min_v:.3f} to {max_v:.3f} (coverage: {coverage_v:.1%})")
    print(f"  UV vertices: {len(uv_layer)}")


def create_test_objects():
    """Create test objects for UV unwrapping."""
    cube = create_cube()
    cube.name = "UVTestCube"

    # Cylinder
    bpy.ops.mesh.primitive_cylinder_add(radius=0.5, depth=2, location=(3, 0, 1))
    cyl = bpy.context.active_object
    cyl.name = "UVCylinder"

    # Sphere
    bpy.ops.mesh.primitive_uv_sphere_add(radius=1, location=(-3, 0, 1))
    sphere = bpy.context.active_object
    sphere.name = "UVSphere"

    return cube, cyl, sphere


def export_gltf(filepath="uv_models.glb"):
    """Export with UVs."""
    bpy.ops.export_scene.gltf(
        filepath=filepath,
        export_format='GLB',
        export_apply=True,
        export_yup=True,
        export_texcoords=True,  # Include UVs
    )
    print(f"Exported {filepath}")


def main():
    print("=== UV Unwrapping ===")
    clear_scene()

    cube, cyl, sphere = create_test_objects()

    # Unwrap each with appropriate method
    smart_uv_unwrap(cube, angle_limit=66)
    cylinder_unwrap(cyl)
    smart_uv_unwrap(sphere, angle_limit=66)

    # Check UV stats
    for obj in [cube, cyl, sphere]:
        check_uv_stats(obj)

    export_gltf()
    print("Done.")


if __name__ == "__main__":
    main()
