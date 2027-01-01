"""Topology optimization and polygon budget management for web.

Run: blender -b -P topology.py
"""

import bpy
import bmesh


def clear_scene():
    bpy.ops.object.select_all(action='SELECT')
    bpy.ops.object.delete(use_global=False)


def analyze_mesh(obj):
    """Analyze mesh topology — vertices, edges, faces, tris."""
    mesh = obj.data
    bm = bmesh.new()
    bm.from_mesh(mesh)

    verts = len(bm.verts)
    edges = len(bm.edges)
    faces = len(bm.faces)
    tris = sum(len(f.verts) - 2 for f in bm.faces)  # triangles = n-2 per n-gon

    # Non-manifold edges
    non_manifold = sum(1 for e in bm.edges if not e.is_manifold)

    bm.free()

    return {
        "vertices": verts,
        "edges": edges,
        "faces": faces,
        "triangles": tris,
        "non_manifold": non_manifold,
    }


def decimate_mesh(obj, ratio=0.5):
    """Reduce polygon count with decimate modifier."""
    mod = obj.modifiers.new("Decimate", 'DECIMATE')
    mod.ratio = ratio
    mod.use_collapse_triangulate = True

    bpy.context.view_layer.objects.active = obj
    bpy.ops.object.modifier_apply(modifier=mod.name)

    stats = analyze_mesh(obj)
    print(f"Decimated {obj.name}: {stats['triangles']} triangles")
    return stats


def remove_doubles(obj, threshold=0.0001):
    """Merge duplicate vertices."""
    bpy.context.view_layer.objects.active = obj
    obj.select_set(True)
    bpy.ops.object.mode_set(mode='EDIT')
    bpy.ops.mesh.select_all(action='SELECT')
    bpy.ops.mesh.remove_doubles(threshold=threshold)
    bpy.ops.object.mode_set(mode='OBJECT')
    obj.select_set(False)

    stats = analyze_mesh(obj)
    print(f"Cleaned {obj.name}: {stats['vertices']} verts")
    return stats


def triangulate_mesh(obj):
    """Convert all faces to triangles — required for some exports."""
    bpy.context.view_layer.objects.active = obj
    obj.select_set(True)
    bpy.ops.object.mode_set(mode='EDIT')
    bpy.ops.mesh.select_all(action='SELECT')
    bpy.ops.mesh.quads_convert_to_tris(quad_method='BEAUTY', ngon_method='BEAUTY')
    bpy.ops.object.mode_set(mode='OBJECT')
    obj.select_set(False)

    stats = analyze_mesh(obj)
    print(f"Triangulated {obj.name}: {stats['triangles']} tris")
    return stats


def check_web_budget(obj, category="prop"):
    """Check if mesh meets web polygon budget."""
    budgets = {
        "hero": {"tris": 100000, "verts": 50000},
        "character": {"tris": 50000, "verts": 25000},
        "prop": {"tris": 10000, "verts": 5000},
        "environment": {"tris": 200000, "verts": 100000},
        "ui": {"tris": 1000, "verts": 500},
    }

    stats = analyze_mesh(obj)
    budget = budgets.get(category, budgets["prop"])

    issues = []
    if stats["triangles"] > budget["tris"]:
        issues.append(f"Triangles {stats['triangles']} > {budget['tris']}")
    if stats["vertices"] > budget["verts"]:
        issues.append(f"Vertices {stats['vertices']} > {budget['verts']}")
    if stats["non_manifold"] > 0:
        issues.append(f"{stats['non_manifold']} non-manifold edges")

    return {
        "within_budget": len(issues) == 0,
        "issues": issues,
        "stats": stats,
    }


def create_test_mesh(name="TestMesh", subdivisions=3):
    """Create a high-poly mesh for testing."""
    bpy.ops.mesh.primitive_ico_sphere_add(radius=1, subdivisions=subdivisions)
    obj = bpy.context.active_object
    obj.name = name
    return obj


def optimize_for_web(obj, category="prop"):
    """Full optimization pipeline for web."""
    print(f"\n=== Optimizing {obj.name} ({category}) ===")

    # Initial stats
    stats = analyze_mesh(obj)
    print(f"Before: {stats['triangles']} tris, {stats['vertices']} verts")

    # Remove doubles
    stats = remove_doubles(obj)

    # Decimate to budget
    budget = check_web_budget(obj, category)
    if not budget["within_budget"]:
        # Calculate decimation ratio needed
        budget_tris = {"hero": 100000, "character": 50000, "prop": 10000,
                       "environment": 200000, "ui": 1000}[category]
        ratio = min(0.9, budget_tris / stats["triangles"])
        stats = decimate_mesh(obj, ratio)

    # Final check
    final = check_web_budget(obj, category)
    print(f"After: {final['stats']['triangles']} tris, {final['stats']['vertices']} verts")
    print(f"Within budget: {final['within_budget']}")
    if final["issues"]:
        for issue in final["issues"]:
            print(f"  Issue: {issue}")

    return final


def export_optimized(filepath="optimized.glb"):
    """Export optimized mesh."""
    bpy.ops.export_scene.gltf(
        filepath=filepath,
        export_format='GLB',
        export_apply=True,
        export_yup=True,
    )
    print(f"Exported {filepath}")


def main():
    print("=== Topology & Polygon Budget ===")
    clear_scene()

    # Create high-poly test mesh
    sphere = create_test_mesh("HighPolySphere", subdivisions=4)

    # Optimize
    result = optimize_for_web(sphere, "prop")

    export_optimized()
    print("Done.")


if __name__ == "__main__":
    main()
