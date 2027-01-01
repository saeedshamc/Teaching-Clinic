/** Blender headless Python scripting patterns. */

/** Command to run Blender headless. */
export const BLENDER_HEADLESS = "blender -b -P script.py";

/** Basic script structure. */
export const SCRIPT_STRUCTURE = `
import bpy

# 1. Clean scene
bpy.ops.object.select_all(action='SELECT')
bpy.ops.object.delete()
for m in bpy.data.meshes: bpy.data.meshes.remove(m)
for m in bpy.data.materials: bpy.data.materials.remove(m)

# 2. Create objects
bpy.ops.mesh.primitive_cube_add(location=(0,0,0))
cube = bpy.context.active_object

# 3. Modify
cube.scale = (2, 1, 0.5)
bpy.ops.object.transform_apply(scale=True)

# 4. Material
mat = bpy.data.materials.new(name="Red")
mat.use_nodes = True
bsdf = mat.node_tree.nodes["Principled BSDF"]
bsdf.inputs["Base Color"].default_value = (1, 0, 0, 1)
cube.data.materials.append(mat)

# 5. Export
bpy.ops.export_scene.gltf(
    filepath="output/model.glb",
    export_format='GLB',
    export_apply=True,
    export_yup=True,
)
`;

/** Common bpy operations. */
export const BPY_OPERATIONS = {
  // Object creation
  cube: "bpy.ops.mesh.primitive_cube_add()",
  sphere: "bpy.ops.mesh.primitive_uv_sphere_add()",
  cylinder: "bpy.ops.mesh.primitive_cylinder_add()",
  plane: "bpy.ops.mesh.primitive_plane_add()",
  torus: "bpy.ops.mesh.primitive_torus_add()",

  // Modifiers
  subsurf: "mod = obj.modifiers.new('Subsurf', 'SUBSURF'); mod.subdivision_type='SIMPLE'",
  bevel: "mod = obj.modifiers.new('Bevel', 'BEVEL'); mod.width=0.05",
  solidify: "mod = obj.modifiers.new('Solidify', 'SOLIDIFY'); mod.thickness=0.1",

  // Materials
  material: `mat = bpy.data.materials.new(name="Mat")
mat.use_nodes = True
bsdf = mat.node_tree.nodes["Principled BSDF"]
bsdf.inputs["Base Color"].default_value = (r, g, b, 1)
bsdf.inputs["Metallic"].default_value = 0.0
bsdf.inputs["Roughness"].default_value = 0.5`,

  // Transform
  transform: `obj.location = (x, y, z)
obj.rotation_euler = (rx, ry, rz)
obj.scale = (sx, sy, sz)
bpy.ops.object.transform_apply(location=True, rotation=True, scale=True)`,

  // Export
  export: `bpy.ops.export_scene.gltf(
    filepath="model.glb",
    export_format='GLB',
    export_apply=True,
    export_yup=True,
)`,
};

/** Script templates for common tasks. */
export const SCRIPT_TEMPLATES = {
  // Generate grid of objects
  grid: `import bpy

count = 10
spacing = 2
for i in range(count):
    for j in range(count):
        bpy.ops.mesh.primitive_cube_add(location=(i*spacing, j*spacing, 0))
        cube = bpy.context.active_object
        cube.scale = (0.5, 0.5, 0.5)
        
bpy.ops.export_scene.gltf(filepath="grid.glb", export_format='GLB')`,

  // Procedural terrain
  terrain: `import bpy
import math
import random

# Create grid
bpy.ops.mesh.primitive_grid_add(x_subdivisions=50, y_subdivisions=50, size=20)
terrain = bpy.context.active_object

# Displace vertices
for v in terrain.data.vertices:
    x, y = v.co.x, v.co.y
    z = math.sin(x * 0.5) * math.cos(y * 0.5) * 2
    z += random.random() * 0.1
    v.co.z = z

bpy.ops.export_scene.gltf(filepath="terrain.glb", export_format='GLB')`,

  // Instanced scatter
  scatter: `import bpy
import random

# Create base object
bpy.ops.mesh.primitive_ico_sphere_add(radius=0.5)
base = bpy.context.active_object

# Create instances
for i in range(100):
    x = random.uniform(-10, 10)
    y = random.uniform(-10, 10)
    z = random.uniform(0, 5)
    bpy.ops.object.duplicate()
    obj = bpy.context.active_object
    obj.location = (x, y, z)
    obj.scale = (random.uniform(0.5, 1.5),) * 3

bpy.ops.export_scene.gltf(filepath="scatter.glb", export_format='GLB')`,
};

/** Check if script is valid Python (basic). */
export function checkScriptSyntax(script: string): {
  valid: boolean;
  issues: string[];
} {
  const issues: string[] = [];

  // Check for common issues
  if (!script.includes("import bpy")) issues.push("Missing 'import bpy'");
  if (!script.includes("bpy.ops")) issues.push("No bpy operations found");
  if (script.includes("TODO")) issues.push("Contains TODO");
  if (script.includes("FIXME")) issues.push("Contains FIXME");

  // Check for unbalanced parentheses
  const open = (script.match(/\(/g) || []).length;
  const close = (script.match(/\)/g) || []).length;
  if (open !== close) issues.push("Unbalanced parentheses");

  return { valid: issues.length === 0, issues };
}
