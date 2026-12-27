# راه‌حل تمرین‌ها — جلسهٔ ۳

## آسان

### ۱. .gitignore کامل

```gitignore
# Dependencies
node_modules/

# Build
/dist/
/build/
*.tsbuildinfo

# Environment
.env
.env.*
!.env.example

# Blender
*.blend1
*.blend2
*.blend@

# 3D cache
.cache/
blender-thumbnail/

# OS
.DS_Store
Thumbs.db

# Logs
*.log
npm-debug.log*

# Editor
.vscode/
.idea/
*.swp
```

### ۲. تست .exr

```ts
const issues = validateAssetFile("envs/studio.exr", 900_000);
expect(issues.filter(i => i.severity === "error")).toHaveLength(0);
```

### ۳. generateAssetsMd برای ۳ asset

```ts
const md = generateAssetsMd([
  { path: "models/chair.glb", bytes: 460000, license: "CC0", source: "poly.pizza", author: "Qureator" },
  { path: "textures/fabric.ktx2", bytes: 120000, license: "procedural", source: "generated", author: "us" },
  { path: "envs/studio.hdr", bytes: 800000, license: "CC0", source: "polyhaven", author: "Sergej Majboroda" },
]);
```

## متوسط

### ۴. AssetBudget

```ts
class AssetBudget {
  constructor(private maxTotalBytes: number) {}
  
  check(folderSize: number): { ok: boolean; usedPercent: number } {
    const pct = folderSize / this.maxTotalBytes * 100;
    return { ok: pct <= 100, usedPercent: Math.round(pct) };
  }
}
```

### ۵. مشکوک licenses

```ts
const SUSPICIOUS = ["found on google", "downloaded", "internet", "free", "unknown"];
// در validateLicenses:
if (SUSPICIOUS.some(s => a.license.toLowerCase().includes(s))) {
  issues.push({ path: a.path, severity: "error", message: "Suspicious license — verify source" });
}
```

### ۶. git lfs parser

```ts
import { execSync } from "child_process";
function lfsTotalSize(): number {
  const out = execSync("git lfs ls-files -s").toString();
  let total = 0;
  for (const line of out.split("\n")) {
    const m = line.match(/([a-f0-9]{64}) \* (.+) \((\d+) bytes\)/);
    if (m) total += parseInt(m[3]);
  }
  return total;
}
```

## سخت

### ۷. AssetScanner

```ts
import { readdirSync, statSync } from "fs";
import { join, extname } from "path";

function scanAssets(dir: string): AssetEntry[] {
  const entries: AssetEntry[] = [];
  for (const f of readdirSync(dir)) {
    const full = join(dir, f);
    const stat = statSync(full);
    if (stat.isDirectory()) {
      entries.push(...scanAssets(full));
    } else if (DEFAULT_RULES.allowedExtensions.includes(extname(f).toLowerCase())) {
      entries.push({ path: full, bytes: stat.size, license: "unknown", source: "", author: "" });
    }
  }
  return entries;
}
```

### ۸. Blender pipeline doc

```
Blender Asset Pipeline:
1. Model in Blender (low-poly, clean topology)
2. UV unwrap + bake textures (if needed)
3. Export glTF: File → Export → glTF 2.0 (.glb)
   - Format: GLB (binary)
   - Include: +Y up, apply modifiers, export animations
4. Optimize: gltf-transform optimize input.glb output.glb
5. Compress textures: toktx or basisu
6. Verify in Three.js: GLTFLoader.load()
7. Record in ASSETS.md
```

### ۹. Pre-commit hook

```bash
#!/bin/sh
# .git/hooks/pre-commit
npx tsx scripts/asset-check.ts --staged
if [ $? -ne 0 ]; then
  echo "Asset governance check failed"
  exit 1
fi
```
