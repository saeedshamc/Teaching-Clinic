# جلسهٔ ۷۶ — Shader Gallery Project (پایان فاز ۶)

## اهداف

- Shader gallery با categories.
- Easy/Medium/Hard effects.
- Search و filter.
- Gallery statistics.

## پیش‌نیاز

همهٔ جلسات ۶۳–۷۵

## مدت

۲ ساعت

## تئوری

### Gallery Structure

```
Shader Gallery
├── Basics (Easy)
│   ├── Color Gradient
│   ├── Checkerboard
│   └── Stripes
├── Noise & Procedural (Medium)
│   ├── Value Noise
│   ├── FBM
│   ├── Simplex
│   └── Voronoi
├── Lighting Effects (Medium)
│   ├── Fresnel
│   ├── Rim Light
│   └── Diffuse
├── Distortion (Medium)
│   ├── Wave
│   ├── Ripple
│   └── Displacement
└── Advanced (Hard)
    ├── Dissolve
    ├── Reveal
    ├── Raymarching
    └── GPGPU
```

### Gallery Item

```ts
interface GalleryItem {
  id: string;
  name: string;
  category: "basics" | "noise" | "lighting" | "distortion" | "advanced";
  difficulty: "Easy" | "Medium" | "Hard";
  description: string;
  vertexShader?: string;
  fragmentShader?: string;
  uniforms?: Record<string, unknown>;
}
```

### Filtering & Search

```ts
// Filter by category
const basics = filterByCategory(items, "basics");

// Filter by difficulty
const easy = filterByDifficulty(items, "Easy");

// Search
const results = searchItems(items, "noise");
```

## کد مهم

```ts
// Get gallery stats
const stats = getGalleryStats(GALLERY_ITEMS);
// { total: 20, byCategory: {...}, byDifficulty: {...} }

// Filter and display
const basics = filterByCategory(GALLERY_ITEMS, "basics");
const easy = filterByDifficulty(basics, "Easy");
```

## اشتباهات رایج

- ❌ Too many items → overwhelming.
- ❌ Missing categories → hard to navigate.
- ❌ No difficulty labels → unclear progression.
- ❌ No search → hard to find specific effect.

## Design Notes

- Gallery = learning resource.
- Categories = organized by topic.
- Difficulty = learning path.
- Search = quick access.
- Stats = overview of coverage.

## جمع‌بندی

- Gallery = collection of shader effects.
- Categories organize by topic.
- Difficulty guides learning.
- Search/filter = easy navigation.
- Stats = overview.

## جلسهٔ بعد

جلسهٔ ۷۷ — R3F Fundamentals (فاز ۷ — React Three Fiber).

## لینک‌ها

- جلسهٔ ۶۳–۷۵ — all shader sessions
- جلسهٔ ۳۲ — post-processing-intro
