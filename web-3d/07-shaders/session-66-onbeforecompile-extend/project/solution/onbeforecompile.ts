import * as THREE from "three";

/** onBeforeCompile patterns for extending built-in materials. */

/** Injection points in Three.js shader chunks. */
export const INJECTION_POINTS = {
  vertex: {
    begin_vertex: "#include <begin_vertex>",
    beginnormal_vertex: "#include <beginnormal_vertex>",
    project_vertex: "#include <project_vertex>",
    worldpos_vertex: "#include <worldpos_vertex>",
  },
  fragment: {
    map_fragment: "#include <map_fragment>",
    color_fragment: "#include <color_fragment>",
    normal_fragment_begin: "#include <normal_fragment_begin>",
    roughnessmap_fragment: "#include <roughnessmap_fragment>",
    metalnessmap_fragment: "#include <metalnessmap_fragment>",
    emissivemap_fragment: "#include <emissivemap_fragment>",
  },
};

/** Common onBeforeCompile patterns. */
export const ONBEFORECOMPILE_PATTERNS = {
  // Add custom uniform
  addUniform: (uniformName: string, glslType: string, defaultValue: unknown) => ({
    uniforms: { [uniformName]: { value: defaultValue } },
    vertexShader: `uniform ${glslType} ${uniformName};`,
    fragmentShader: `uniform ${glslType} ${uniformName};`,
  }),

  // Inject vertex displacement
  vertexDisplacement: (uniformName: string, displacementCode: string) => ({
    vertexShader: `
      uniform float ${uniformName};
      #include <begin_vertex>
      ${displacementCode}
    `,
  }),

  // Inject fragment color modification
  fragmentColor: (uniformName: string, colorCode: string) => ({
    fragmentShader: `
      uniform vec3 ${uniformName};
      #include <color_fragment>
      diffuseColor.rgb *= ${uniformName};
    `,
  }),

  // Add fresnel effect
  fresnel: {
    vertexShader: `
      varying vec3 vViewPosition;
      varying vec3 vNormalW;
      #include <worldpos_vertex>
      #include <defaultnormal_vertex>
      vViewPosition = -mvPosition.xyz;
      vNormalW = normalize(transformedNormal);
    `,
    fragmentShader: `
      varying vec3 vViewPosition;
      varying vec3 vNormalW;
      uniform vec3 fresnelColor;
      uniform float fresnelPower;
      #include <emissivemap_fragment>
      float fresnel = pow(1.0 - dot(normalize(vViewPosition), normalize(vNormalW)), fresnelPower);
      totalEmissiveRadiance += fresnelColor * fresnel;
    `,
  },
};

/** Create material with onBeforeCompile extension. */
export function extendMaterial(
  material: THREE.Material,
  options: {
    vertexShader?: string;
    fragmentShader?: string;
    uniforms?: Record<string, THREE.IUniform>;
  }
): THREE.Material {
  const customShader = { ...options };

  material.onBeforeCompile = (shader) => {
    // Merge uniforms
    Object.assign(shader.uniforms, customShader.uniforms);

    // Replace shader chunks
    if (customShader.vertexShader) {
      shader.vertexShader = shader.vertexShader.replace(
        "#include <begin_vertex>",
        customShader.vertexShader
      );
    }
    if (customShader.fragmentShader) {
      shader.fragmentShader = shader.fragmentShader.replace(
        "#include <color_fragment>",
        customShader.fragmentShader
      );
    }
  };

  // Force recompile
  material.needsUpdate = true;

  return material;
}

/** Check if onBeforeCompile is compatible with material. */
export function checkCompatibility(material: THREE.Material): {
  compatible: boolean;
  issues: string[];
} {
  const issues: string[] = [];

  // Points and Lines materials may not support all chunks
  if (material instanceof THREE.PointsMaterial || material instanceof THREE.LineBasicMaterial) {
    issues.push("Points/Lines materials have limited shader chunks");
  }

  // RawShaderMaterial doesn't support onBeforeCompile
  if (material instanceof THREE.RawShaderMaterial) {
    issues.push("RawShaderMaterial doesn't support onBeforeCompile — write custom shader");
  }

  return {
    compatible: issues.length === 0,
    issues,
  };
}

/** Injection point reference for common effects. */
export const EFFECT_INJECTION_POINTS = {
  displacement: "begin_vertex (vertex)",
  colorTint: "color_fragment (fragment)",
  normalModification: "normal_fragment_begin (fragment)",
  emissive: "emissivemap_fragment (fragment)",
  roughness: "roughnessmap_fragment (fragment)",
  metalness: "metalnessmap_fragment (fragment)",
};
