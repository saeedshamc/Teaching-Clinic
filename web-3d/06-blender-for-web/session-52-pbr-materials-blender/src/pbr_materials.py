"""PBR materials for web export — Principled BSDF setup.

Run: blender -b -P pbr_materials.py
"""

import bpy


def clear_scene():
    bpy.ops.object.select_all(action='SELECT')
    bpy.ops.object.delete(use_global=False)


def create_material(name, base_color, metallic=0.0, roughness=0.5,
                    specular=0.5, ior=1.45):
    """Create a PBR material with Principled BSDF."""
    mat = bpy.data.materials.new(name=name)
    mat.use_nodes = True

    # Clear default nodes
    nodes = mat.node_tree.nodes
    nodes.clear()

    # Output node
    output = nodes.new('ShaderNodeOutputMaterial')
    output.location = (400, 0)

    # Principled BSDF
    bsdf = nodes.new('ShaderNodeBsdfPrincipled')
    bsdf.location = (0, 0)

    # Set PBR values
    bsdf.inputs["Base Color"].default_value = (*base_color, 1.0)
    bsdf.inputs["Metallic"].default_value = metallic
    bsdf.inputs["Roughness"].default_value = roughness
    bsdf.inputs["IOR"].default_value = ior

    # Specular (Blender 4.x uses Specular IOR Level)
    if "Specular IOR Level" in bsdf.inputs:
        bsdf.inputs["Specular IOR Level"].default_value = specular
    elif "Specular" in bsdf.inputs:
        bsdf.inputs["Specular"].default_value = specular

    # Connect
    mat.node_tree.links.new(bsdf.outputs["BSDF"], output.inputs["Surface"])

    return mat


def create_material_with_textures(name, base_color_tex=None, normal_tex=None,
                                   roughness_tex=None, metallic_tex=None):
    """Create material with texture inputs."""
    mat = bpy.data.materials.new(name=name)
    mat.use_nodes = True
    nodes = mat.node_tree.nodes
    links = mat.node_tree.links

    nodes.clear()
    output = nodes.new('ShaderNodeOutputMaterial')
    output.location = (600, 0)
    bsdf = nodes.new('ShaderNodeBsdfPrincipled')
    bsdf.location = (200, 0)

    # Base color texture
    if base_color_tex:
        tex_node = nodes.new('ShaderNodeTexImage')
        tex_node.location = (-200, 200)
        tex_node.image = bpy.data.images.load(base_color_tex)
        links.new(tex_node.outputs["Color"], bsdf.inputs["Base Color"])

    # Normal map
    if normal_tex:
        normal_node = nodes.new('ShaderNodeTexImage')
        normal_node.location = (-200, 0)
        normal_node.image = bpy.data.images.load(normal_tex)
        normal_map = nodes.new('ShaderNodeNormalMap')
        normal_map.location = (0, -100)
        links.new(normal_node.outputs["Color"], normal_map.inputs["Color"])
        links.new(normal_map.outputs["Normal"], bsdf.inputs["Normal"])

    # Roughness texture
    if roughness_tex:
        rough_node = nodes.new('ShaderNodeTexImage')
        rough_node.location = (-200, -200)
        rough_node.image = bpy.data.images.load(roughness_tex)
        links.new(rough_node.outputs["Color"], bsdf.inputs["Roughness"])

    links.new(bsdf.outputs["BSDF"], output.inputs["Surface"])
    return mat


def create_test_objects():
    """Create test objects with different materials."""
    materials = [
        create_material("Metal", (0.7, 0.7, 0.7, 1), metallic=1.0, roughness=0.3),
        create_material("Plastic", (0.8, 0.2, 0.2, 1), metallic=0.0, roughness=0.6),
        create_material("Glass", (0.9, 0.9, 0.9, 1), metallic=0.0, roughness=0.1, ior=1.5),
        create_material("Fabric", (0.3, 0.3, 0.5, 1), metallic=0.0, roughness=0.9),
        create_material("Gold", (0.83, 0.68, 0.21, 1), metallic=1.0, roughness=0.25),
    ]

    # Create sphere for each material
    for i, mat in enumerate(materials):
        bpy.ops.mesh.primitive_uv_sphere_add(radius=0.5, location=(i * 1.5, 0, 0.5))
        obj = bpy.context.active_object
        obj.name = f"Sphere_{mat.name}"
        obj.data.materials.append(mat)

    return materials


def verify_materials():
    """Print material info."""
    print("=== Material Verification ===")
    for mat in bpy.data.materials:
        if mat.use_nodes:
            bsdf = mat.node_tree.nodes.get("Principled BSDF")
            if bsdf:
                base = bsdf.inputs["Base Color"].default_value
                metal = bsdf.inputs["Metallic"].default_value
                rough = bsdf.inputs["Roughness"].default_value
                print(f"{mat.name}: RGB=({base[0]:.2f},{base[1]:.2f},{base[2]:.2f}) "
                      f"Metal={metal:.2f} Rough={rough:.2f}")


def export_gltf(filepath="pbr_models.glb"):
    """Export with PBR materials."""
    bpy.ops.export_scene.gltf(
        filepath=filepath,
        export_format='GLB',
        export_apply=True,
        export_yup=True,
        export_materials='EXPORT',
    )
    print(f"Exported {filepath}")


def main():
    print("=== PBR Materials ===")
    clear_scene()
    create_test_objects()
    verify_materials()
    export_gltf()
    print("Done.")


if __name__ == "__main__":
    main()
