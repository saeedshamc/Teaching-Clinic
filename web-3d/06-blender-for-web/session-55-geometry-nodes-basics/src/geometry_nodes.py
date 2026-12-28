"""Geometry Nodes basics for procedural web assets — headless script.

Run: blender -b -P geometry_nodes.py
"""

import bpy


def clear_scene():
    bpy.ops.object.select_all(action='SELECT')
    bpy.ops.object.delete(use_global=False)


def create_geometry_nodes_modifier(obj, node_group_name="GeoNodes"):
    """Create a geometry nodes modifier."""
    # Create node group
    node_group = bpy.data.node_groups.new(node_group_name, 'GeometryNodeTree')
    node_group.interface.new_socket(name="Geometry", in_out='INPUT', socket_type='NodeSocketGeometry')
    node_group.interface.new_socket(name="Geometry", in_out='OUTPUT', socket_type='NodeSocketGeometry')

    # Add modifier
    mod = obj.modifiers.new(name="GeometryNodes", type='NODES')
    mod.node_group = node_group

    return mod, node_group


def create_simple_scatter(node_group):
    """Create a simple scatter — distribute points on surface."""
    nodes = node_group.nodes
    links = node_group.links

    # Clear default nodes
    nodes.clear()

    # Input geometry node
    input_geo = nodes.new('NodeGroupInput')
    input_geo.location = (-600, 0)

    # Distribute points on faces
    distribute = nodes.new('GeometryNodeDistributePointsOnFaces')
    distribute.location = (-300, 0)
    distribute.distribute_method = 'RANDOM'
    distribute.inputs["Density"].default_value = 10.0

    # Instance on points
    instance = nodes.new('GeometryNodeInstanceOnPoints')
    instance.location = (0, 0)

    # Cube to instance
    cube = nodes.new('GeometryNodeMeshCube')
    cube.location = (-300, -200)
    cube.inputs["Size"].default_value = (0.2, 0.2, 0.2)

    # Realize instances
    realize = nodes.new('GeometryNodeRealizeInstances')
    realize.location = (300, 0)

    # Output
    output = nodes.new('NodeGroupOutput')
    output.location = (600, 0)

    # Connect
    links.new(input_geo.outputs["Geometry"], distribute.inputs["Mesh"])
    links.new(distribute.outputs["Points"], instance.inputs["Points"])
    links.new(cube.outputs["Mesh"], instance.inputs["Instance"])
    links.new(instance.outputs["Instances"], realize.inputs["Geometry"])
    links.new(realize.outputs["Geometry"], output.inputs["Geometry"])


def create_procedural_forest(count=100):
    """Create a procedural forest using geometry nodes."""
    # Ground plane
    bpy.ops.mesh.primitive_plane_add(size=50)
    ground = bpy.context.active_object
    ground.name = "ForestGround"

    # Add geometry nodes modifier
    mod, node_group = create_geometry_nodes_modifier(ground, "ForestGen")

    # Simple tree instance — use ico sphere as placeholder
    nodes = node_group.nodes
    links = node_group.links

    # Clear and rebuild
    nodes.clear()

    input_geo = nodes.new('NodeGroupInput')
    input_geo.location = (-800, 0)

    # Distribute points
    distribute = nodes.new('GeometryNodeDistributePointsOnFaces')
    distribute.location = (-500, 0)
    distribute.distribute_method = 'RANDOM'
    distribute.inputs["Density"].default_value = count / 2500  # density for 50x50 plane

    # Random rotation
    random_rot = nodes.new('FunctionNodeRandomValue')
    random_rot.location = (-500, -200)
    random_rot.data_type = 'FLOAT_VECTOR'
    random_rot.inputs[3].default_value = (0, 0, 0)  # min
    random_rot.inputs[4].default_value = (0, 0, 6.28)  # max (2π)

    # Tree instance — cone for trunk + sphere for foliage (simplified)
    cone = nodes.new('GeometryNodeMeshCone')
    cone.location = (-300, -300)
    cone.inputs["Radius Top"].default_value = 0.1
    cone.inputs["Radius Bottom"].default_value = 0.2
    cone.inputs["Depth"].default_value = 2.0

    # Transform to position correctly
    transform = nodes.new('GeometryNodeTransform')
    transform.location = (-100, -200)
    transform.inputs["Translation"].default_value = (0, 0, 1)

    instance = nodes.new('GeometryNodeInstanceOnPoints')
    instance.location = (0, 0)

    realize = nodes.new('GeometryNodeRealizeInstances')
    realize.location = (300, 0)

    output = nodes.new('NodeGroupOutput')
    output.location = (600, 0)

    # Connect
    links.new(input_geo.outputs["Geometry"], distribute.inputs["Mesh"])
    links.new(distribute.outputs["Points"], instance.inputs["Points"])
    links.new(cone.outputs["Mesh"], transform.inputs["Geometry"])
    links.new(transform.outputs["Geometry"], instance.inputs["Instance"])
    links.new(instance.outputs["Instances"], realize.inputs["Geometry"])
    links.new(realize.outputs["Geometry"], output.inputs["Geometry"])

    return ground


def create_fence_line(length=20, post_spacing=1):
    """Create a fence using geometry nodes."""
    # Line curve
    curve_data = bpy.data.curves.new("FenceCurve", type='CURVE')
    curve_data.dimensions = '3D'
    spline = curve_data.splines.new('POLY')
    spline.points.add(1)
    spline.points[0].co = (0, 0, 0, 1)
    spline.points[1].co = (length, 0, 0, 1)

    curve_obj = bpy.data.objects.new("FenceCurve", curve_data)
    bpy.context.collection.objects.link(curve_obj)

    # Convert to mesh for geometry nodes
    bpy.context.view_layer.objects.active = curve_obj
    curve_obj.select_set(True)
    bpy.ops.object.convert(target='MESH')
    curve_obj.select_set(False)

    # Geometry nodes modifier
    mod, node_group = create_geometry_nodes_modifier(curve_obj, "FenceGen")

    # Resample curve to get points
    nodes = node_group.nodes
    links = node_group.links
    nodes.clear()

    input_geo = nodes.new('NodeGroupInput')
    input_geo.location = (-800, 0)

    # Curve to points
    curve_to_points = nodes.new('GeometryNodeCurveToPoints')
    curve_to_points.location = (-500, 0)
    curve_to_points.mode = 'COUNT'
    curve_to_points.inputs["Count"].default_value = int(length / post_spacing)

    # Post instance — cube
    cube = nodes.new('GeometryNodeMeshCube')
    cube.location = (-300, -200)
    cube.inputs["Size"].default_value = (0.1, 0.1, 1.0)

    transform = nodes.new('GeometryNodeTransform')
    transform.location = (-100, -200)
    transform.inputs["Translation"].default_value = (0, 0, 0.5)

    instance = nodes.new('GeometryNodeInstanceOnPoints')
    instance.location = (0, 0)

    realize = nodes.new('GeometryNodeRealizeInstances')
    realize.location = (300, 0)

    output = nodes.new('NodeGroupOutput')
    output.location = (600, 0)

    # Connect
    links.new(input_geo.outputs["Geometry"], curve_to_points.inputs["Curve"])
    links.new(curve_to_points.outputs["Points"], instance.inputs["Points"])
    links.new(cube.outputs["Mesh"], transform.inputs["Geometry"])
    links.new(transform.outputs["Geometry"], instance.inputs["Instance"])
    links.new(instance.outputs["Instances"], realize.inputs["Geometry"])
    links.new(realize.outputs["Geometry"], output.inputs["Geometry"])

    return curve_obj


def verify_geometry_nodes():
    """Check geometry nodes setup."""
    for obj in bpy.context.scene.objects:
        if obj.modifiers:
            for mod in obj.modifiers:
                if mod.type == 'NODES':
                    print(f"{obj.name}: Geometry Nodes modifier found")
                    if mod.node_group:
                        print(f"  Node group: {mod.node_group.name}")
                        print(f"  Nodes: {len(mod.node_group.nodes)}")


def export_gltf(filepath="procedural.glb"):
    """Export procedural geometry."""
    # Apply modifiers for export
    for obj in bpy.context.scene.objects:
        if obj.type == 'MESH' and obj.modifiers:
            bpy.context.view_layer.objects.active = obj
            for mod in obj.modifiers:
                try:
                    bpy.ops.object.modifier_apply(modifier=mod.name)
                except:
                    pass

    bpy.ops.export_scene.gltf(
        filepath=filepath,
        export_format='GLB',
        export_apply=True,
        export_yup=True,
    )
    print(f"Exported {filepath}")


def main():
    print("=== Geometry Nodes Basics ===")
    clear_scene()

    # Create procedural objects
    forest = create_procedural_forest(count=100)
    fence = create_fence_line(length=20, post_spacing=2)

    verify_geometry_nodes()
    export_gltf()
    print("Done.")


if __name__ == "__main__":
    main()
