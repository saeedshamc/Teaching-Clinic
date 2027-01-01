import { describe, it, expect } from "vitest";
import { checkScriptSyntax, SCRIPT_TEMPLATES, BPY_OPERATIONS } from "./blender_python";

describe("checkScriptSyntax", () => {
  it("passes valid script", () => {
    const script = `
import bpy
bpy.ops.mesh.primitive_cube_add()
cube = bpy.context.active_object
bpy.ops.export_scene.gltf(filepath="test.glb")
`;
    const result = checkScriptSyntax(script);
    expect(result.valid).toBe(true);
  });

  it("flags missing import bpy", () => {
    const script = `bpy.ops.mesh.primitive_cube_add()`;
    const result = checkScriptSyntax(script);
    expect(result.valid).toBe(false);
    expect(result.issues).toContain("Missing 'import bpy'");
  });

  it("flags unbalanced parens", () => {
    const script = `
import bpy
bpy.ops.mesh.primitive_cube_add(location=(0,0,0)
`;
    const result = checkScriptSyntax(script);
    expect(result.issues.some(i => i.includes("Unbalanced"))).toBe(true);
  });
});

describe("SCRIPT_TEMPLATES", () => {
  it("has grid template", () => {
    expect(SCRIPT_TEMPLATES.grid).toContain("primitive_cube_add");
    expect(SCRIPT_TEMPLATES.grid).toContain("export_scene.gltf");
  });

  it("has terrain template", () => {
    expect(SCRIPT_TEMPLATES.terrain).toContain("primitive_grid_add");
    expect(SCRIPT_TEMPLATES.terrain).toContain("math.sin");
  });

  it("has scatter template", () => {
    expect(SCRIPT_TEMPLATES.scatter).toContain("random.uniform");
    expect(SCRIPT_TEMPLATES.scatter).toContain("duplicate");
  });
});

describe("BPY_OPERATIONS", () => {
  it("has all primitive types", () => {
    expect(BPY_OPERATIONS.cube).toContain("primitive_cube_add");
    expect(BPY_OPERATIONS.sphere).toContain("primitive_uv_sphere_add");
    expect(BPY_OPERATIONS.cylinder).toContain("primitive_cylinder_add");
  });

  it("has modifiers", () => {
    expect(BPY_OPERATIONS.subsurf).toContain("SUBSURF");
    expect(BPY_OPERATIONS.bevel).toContain("BEVEL");
  });
});
