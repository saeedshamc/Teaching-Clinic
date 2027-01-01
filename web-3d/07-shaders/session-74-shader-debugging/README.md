# جلسهٔ ۷۴ — Shader Debugging

## اهداف

- Debug visualizations: normals, UVs, positions, depth.
- Common shader errors و solutions.
- Validation checklist.
- Debug workflow.

## پیش‌نیاز

جلسهٔ ۶۳ (glsl-fundamentals), جلسهٔ ۶۴ (shader-materials)

## مدت

۱٫۵ ساعت

## تئوری

### Debug Visualizations

```glsl
// Normals — check direction
varying vec3 vNormal;
gl_FragColor = vec4(vNormal * 0.5 + 0.5, 1.0);

// UVs — check coordinates
varying vec2 vUv;
gl_FragColor = vec4(vUv, 0.0, 1.0);

// Position — check world/local
varying vec3 vPosition;
gl_FragColor = vec4(vPosition * 0.1 + 0.5, 1.0);

// Depth — check depth buffer
gl_FragColor = vec4(vec3(gl_FragCoord.z), 1.0);
```

### Common Errors

#### Black Screen

| Cause | Solution |
|---|---|
| Missing precision | Add `precision mediump float;` |
| Wrong varying types | Check vertex/fragment match |
| Uniform not set | Verify `material.uniforms` |
| Texture not loaded | Check texture path/format |
| gl_FragColor not set | Ensure assignment |

#### Flickering

| Cause | Solution |
|---|---|
| Precision issues | Use `precision highp float;` |
| Race condition | Update uniforms before render |
| Z-fighting | Adjust near/far planes |
| Uninitialized vars | Initialize all variables |

#### Compilation Error

| Cause | Solution |
|---|---|
| Syntax error | Check braces, semicolons |
| Undefined function | Verify function exists |
| Wrong type casting | Check float(), int(), etc. |
| Reserved word | Rename conflicting variables |

### Debug Workflow

1. Check browser console for compile errors
2. Verify shader code syntax
3. Check varying/uniform consistency
4. Visualize varyings (normals, UVs, positions)
5. Simplify shader to isolate issue
6. Add uniforms step-by-step
7. Check texture loading
8. Test on different GPU/browser

## کد مهم

```ts
// Visualize varying
const code = DEBUG_HELPERS.visualizeVarying("vNormal", "vec3");
// Output: gl_FragColor = vec4(vNormal * 0.5 + 0.5, 1.0);

// Check for NaN
if (isnan(color.r) || isinf(color.r)) {
  gl_FragColor = vec4(1.0, 0.0, 1.0, 1.0); // Magenta = error
}
```

## اشتباهات رایج

- ❌ Not checking console first.
- ❌ Complex shader → hard to debug.
- ❌ Not simplifying → can't isolate issue.
- ❌ Ignoring precision → platform-specific bugs.

## Design Notes

- Debug = systematic approach.
- Visualize = see what's happening.
- Simplify = isolate the problem.
- Console = first line of defense.
- Highp = avoid precision issues.

## جمع‌بندی

- Visualizations = see shader data.
- Common errors = known solutions.
- Checklist = systematic validation.
- Workflow = step-by-step debugging.
- Simplify = isolate issues.

## جلسهٔ بعد

جلسهٔ ۷۵ — TSL و WGSL Introduction.

## لینک‌ها

- جلسهٔ ۶۳ — glsl-fundamentals
- جلسهٔ ۶۴ — shader-materials
- جلسهٔ ۷۲ — custom-postprocessing
