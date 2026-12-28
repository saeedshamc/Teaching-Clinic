import * as THREE from "three";

/** SSAO shader — screen-space ambient occlusion approximation. */
export function createSSAOShader(radius = 0.5, intensity = 1.0): {
  uniforms: Record<string, THREE.IUniform>;
  vertexShader: string;
  fragmentShader: string;
} {
  return {
    uniforms: {
      tDiffuse: { value: null },
      tDepth: { value: null },
      tNormal: { value: null },
      radius: { value: radius },
      intensity: { value: intensity },
      resolution: { value: new THREE.Vector2(1920, 1080) },
    },
    vertexShader: /* glsl */ `
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,
    fragmentShader: /* glsl */ `
      uniform sampler2D tDiffuse;
      uniform sampler2D tDepth;
      uniform sampler2D tNormal;
      uniform float radius;
      uniform float intensity;
      uniform vec2 resolution;
      varying vec2 vUv;

      float linearizeDepth(float d) {
        float near = 0.1;
        float far = 100.0;
        return (2.0 * near) / (far + near - d * (far - near));
      }

      vec3 getNormal(vec2 uv) {
        return texture2D(tNormal, uv).rgb * 2.0 - 1.0;
      }

      void main() {
        vec4 color = texture2D(tDiffuse, vUv);
        vec3 normal = normalize(getNormal(vUv));
        float depth = linearizeDepth(texture2D(tDepth, vUv).x);

        // Sample kernel
        float occlusion = 0.0;
        int samples = 16;
        float angle = 0.0;

        for (int i = 0; i < samples; i++) {
          float fi = float(i);
          angle = fi * 2.399963; // golden angle
          float dist = radius * (fi / float(samples)) * 0.5;
          vec2 offset = vec2(cos(angle), sin(angle)) * dist / resolution;

          float sampleDepth = linearizeDepth(texture2D(tDepth, vUv + offset).x);
          vec3 sampleNormal = getNormal(vUv + offset);

          // Occlusion if sample is closer and normal differs
          float depthDiff = sampleDepth - depth;
          float normalDiff = 1.0 - dot(normal, sampleNormal);
          if (depthDiff < 0.0 && normalDiff > 0.1) {
            occlusion += 1.0;
          }
        }
        occlusion /= float(samples);
        occlusion = clamp(occlusion * intensity, 0.0, 1.0);

        // Darken occluded areas
        color.rgb *= (1.0 - occlusion * 0.5);
        gl_FragColor = color;
      }
    `,
  };
}

/** Outline detection shader — edge detection on depth/normal. */
export function createOutlineShader(threshold = 0.5): {
  uniforms: Record<string, THREE.IUniform>;
  vertexShader: string;
  fragmentShader: string;
} {
  return {
    uniforms: {
      tDiffuse: { value: null },
      tDepth: { value: null },
      tNormal: { value: null },
      threshold: { value: threshold },
      color: { value: new THREE.Color(0x000000) },
      thickness: { value: 1.0 },
    },
    vertexShader: /* glsl */ `
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,
    fragmentShader: /* glsl */ `
      uniform sampler2D tDiffuse;
      uniform sampler2D tDepth;
      uniform sampler2D tNormal;
      uniform float threshold;
      uniform vec3 color;
      uniform float thickness;
      varying vec2 vUv;

      float linearizeDepth(float d) {
        float near = 0.1;
        float far = 100.0;
        return (2.0 * near) / (far + near - d * (far - near));
      }

      vec3 getNormal(vec2 uv) {
        return texture2D(tNormal, uv).rgb * 2.0 - 1.0;
      }

      void main() {
        vec4 color = texture2D(tDiffuse, vUv);
        float centerDepth = linearizeDepth(texture2D(tDepth, vUv).x);
        vec3 centerNormal = getNormal(vUv);

        float edge = 0.0;
        vec2 px = vec2(thickness) / vec2(textureSize(tDepth, 0));

        // Check neighbors
        for (int x = -1; x <= 1; x++) {
          for (int y = -1; y <= 1; y++) {
            if (x == 0 && y == 0) continue;
            vec2 offset = vec2(float(x), float(y)) * px;
            float neighborDepth = linearizeDepth(texture2D(tDepth, vUv + offset).x);
            vec3 neighborNormal = getNormal(vUv + offset);

            float depthDiff = abs(centerDepth - neighborDepth);
            float normalDiff = 1.0 - dot(centerNormal, neighborNormal);

            if (depthDiff > threshold || normalDiff > threshold) {
              edge = 1.0;
            }
          }
        }

        if (edge > 0.5) {
          gl_FragColor = vec4(color.rgb, color.a);
        } else {
          gl_FragColor = vec4(mix(color.rgb, color.rgb * 0.3, 0.3), color.a);
        }
      }
    `,
  };
}

/** Color grading — lift/gamma/gain + saturation + contrast. */
export function createColorGradingShader(): {
  uniforms: Record<string, THREE.IUniform>;
  vertexShader: string;
  fragmentShader: string;
} {
  return {
    uniforms: {
      tDiffuse: { value: null },
      lift: { value: new THREE.Vector3(0.0, 0.0, 0.0) },
      gamma: { value: new THREE.Vector3(1.0, 1.0, 1.0) },
      gain: { value: new THREE.Vector3(1.0, 1.0, 1.0) },
      saturation: { value: 1.0 },
      contrast: { value: 1.0 },
      temperature: { value: 0.0 }, // -1 cool, +1 warm
      tint: { value: 0.0 }, // -1 green, +1 magenta
    },
    vertexShader: /* glsl */ `
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,
    fragmentShader: /* glsl */ `
      uniform sampler2D tDiffuse;
      uniform vec3 lift;
      uniform vec3 gamma;
      uniform vec3 gain;
      uniform float saturation;
      uniform float contrast;
      uniform float temperature;
      uniform float tint;
      varying vec2 vUv;

      vec3 liftGammaGain(vec3 color) {
        // lift: add to shadows
        color += lift * (1.0 - color);
        // gamma: power curve
        color = pow(max(color, 0.0), 1.0 / gamma);
        // gain: multiply highlights
        color *= gain;
        return color;
      }

      float luminance(vec3 c) {
        return dot(c, vec3(0.299, 0.587, 0.114));
      }

      void main() {
        vec3 color = texture2D(tDiffuse, vUv).rgb;

        // Lift/gamma/gain
        color = liftGammaGain(color);

        // Saturation
        float lum = luminance(color);
        color = mix(vec3(lum), color, saturation);

        // Contrast (around middle gray)
        color = (color - 0.5) * contrast + 0.5;

        // Temperature (warm/cool)
        color.r += temperature * 0.1;
        color.b -= temperature * 0.1;

        // Tint (green/magenta)
        color.g += tint * 0.05;
        color.r -= tint * 0.025;
        color.b -= tint * 0.025;

        gl_FragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
      }
    `,
  };
}

/** Helper to compute normal from depth — for SSAO without normal pass. */
export function depthToNormalShader(): string {
  return /* glsl */ `
    uniform sampler2D tDepth;
    uniform vec2 resolution;
    varying vec2 vUv;

    float linearizeDepth(float d) {
      float near = 0.1;
      float far = 100.0;
      return (2.0 * near) / (far + near - d * (far - near));
    }

    vec3 getPosition(vec2 uv, float depth) {
      vec2 ndc = uv * 2.0 - 1.0;
      // Simplified — real impl needs inverse projection matrix
      return vec3(ndc * depth, depth);
    }

    void main() {
      float centerDepth = linearizeDepth(texture2D(tDepth, vUv).x);
      vec2 px = 1.0 / resolution;

      float dx = linearizeDepth(texture2D(tDepth, vUv + vec2(px.x, 0.0)).x) - centerDepth;
      float dy = linearizeDepth(texture2D(tDepth, vUv + vec2(0.0, px.y)).x) - centerDepth;

      vec3 normal = normalize(vec3(-dx * 10.0, -dy * 10.0, 1.0));
      gl_FragColor = vec4(normal * 0.5 + 0.5, 1.0);
    }
  `;
}
