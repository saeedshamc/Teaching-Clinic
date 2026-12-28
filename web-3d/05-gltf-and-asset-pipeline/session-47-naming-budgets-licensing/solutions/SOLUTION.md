# راه‌حل تمرین‌های جلسهٔ ۴۷

## ۱. Validator

```ts
const files = [
  "char_hero_lod0.glb",     // valid
  "my model.glb",           // invalid — space
  "Model_Final.glb",        // invalid — uppercase + final
  "env_city_2k.ktx2",       // valid
  "untitled.glb",           // invalid — generic
];
files.forEach(f => console.log(f, validateFilename(f)));
```

## ۲. License

```ts
["CC0", "CC-BY", "CC-BY-SA", "CC-BY-NC", "Royalty-Free", "Editorial"]
  .forEach(l => console.log(l, licenseAllowsCommercial(l)));
```

## ۳. Budget

```ts
checkBudget("hero-model", 4 * 1024 * 1024, 2); // ok
checkBudget("hero-model", 6 * 1024 * 1024, 1); // too large
checkBudget("prop", 1 * 1024 * 1024, 25); // too many
```

## ۴. ASSETS.md

```markdown
# Assets

| Name | Source | Author | License | Date | Notes |
|------|--------|--------|---------|------|-------|
| hero.glb | self | me | CC0 | 2024-01-15 | Custom |
```

## ۵. Migration

```bash
# Rename files to convention
for f in models/*.glb; do
  newname=$(echo $f | tr ' ' '_' | tr 'A-Z' 'a-z')
  mv "$f" "$newname"
done
```

## ۶. Audit

```ts
const entries = parseAssetsMd("ASSETS.md");
const issues = entries.filter(e => !e.license || !e.source);
```

## ۷. CI check

```yaml
- name: Validate assets
  run: |
    node scripts/validate-assets.js
    # Checks: naming, budgets, licenses
```

## ۸. Manifest

```ts
const manifest: AssetManifestEntry[] = [
  { path: "models/hero.glb", category: "hero-model", size: 1024, format: "glb", license: "CC0", source: "self", author: "me" },
];
validateManifest(manifest);
```
