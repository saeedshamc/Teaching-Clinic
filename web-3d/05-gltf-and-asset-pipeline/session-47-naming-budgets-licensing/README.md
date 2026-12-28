# جلسهٔ ۴۷ — Naming، Budgets و Licensing

## اهداف

- Asset naming conventions.
- Asset budgets per category.
- License types و requirements.
- ASSETS.md manifest.

## پیش‌نیاز

جلسهٔ ۴۶ (textures), جلسهٔ ۳ (git conventions)

## مدت

۱ ساعت

## تئوری

### Naming Convention

```
{category}_{name}_{variant}_{lod}_{format}

examples:
char_hero_lod0.glb
env_city_day_2k.ktx2
prop_crate_a_1k.png
anim_walk_fwd.glb
```

Rules:
- Lowercase + underscores
- No spaces/special chars
- Descriptive but concise
- `_lod0`, `_lod1` for LOD levels
- `_2k`, `_4k` for texture sizes
- `_v2` for versions

### Asset Budgets

| Category | Max Size | Max Count | Format |
|---|---|---|---|
| hero-model | 5MB | 3 | GLB+Draco |
| environment | 10MB | 5 | GLB+Meshopt |
| prop | 2MB | 20 | GLB |
| character | 8MB | 5 | GLB+Draco |
| texture-4k | 8MB | 10 | KTX2 |
| texture-2k | 2MB | 30 | KTX2 |
| texture-1k | 512KB | 50 | WebP/KTX2 |

### License Types

| License | Commercial | Attribution | Notes |
|---|---|---|---|
| CC0 | ✅ | ❌ | Best — public domain |
| CC-BY | ✅ | ✅ | Must credit |
| CC-BY-SA | ✅ | ✅ | + share alike |
| CC-BY-NC | ❌ | ✅ | No commercial |
| Royalty-Free | ✅ | ❌ | Read license |
| Editorial | ❌ | ✅ | NOT for products |

### ASSETS.md

```
| Name | Source | Author | License | Date | Notes |
|------|--------|--------|---------|------|-------|
| hero.glb | self | me | CC0 | 2024-01-15 | Custom model |
| city.ktx2 | polyhaven | Poly Haven | CC0 | 2024-01-10 | HDR environment |
```

## کد مهم

```ts
// Validate filename
const result = validateFilename("char_hero_lod0.glb");
// → { valid: true, issues: [] }

// Check budget
const budget = checkBudget("hero-model", 3 * 1024 * 1024);
// → { withinBudget: true, issues: [] }

// License check
licenseAllowsCommercial("CC0"); // true
licenseAllowsCommercial("CC-BY-NC"); // false
```

## اشتباهات رایج

- ❌ "final_model.glb" — vague naming.
- ❌ CC-BY-NC برای commercial project — legal risk.
- ❌ فراموش ASSETS.md — license compliance.
- ❌ Texture 4K برای mobile — waste bandwidth.

## Design Notes

- Consistent naming = team productivity.
- Budgets prevent performance surprises.
- Licenses = legal protection — document everything.
- CC0 preferred — no attribution needed.

## جمع‌بندی

- Naming: lowercase, descriptive, consistent.
- Budgets: per-category size/count limits.
- Licensing: CC0 best, document all sources.

## جلسهٔ بعد

جلسهٔ ۴۸ — CDN delivery و caching.

## لینک‌ها

- جلسهٔ ۴۸ — CDN/caching
- جلسهٔ ۳ — git conventions
- جلسهٔ ۴۶ — textures
