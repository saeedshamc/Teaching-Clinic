/** Asset naming conventions, budgets and licensing helpers. */

/** Naming convention for 3D assets. */
export const NAMING_CONVENTION = {
  pattern: "{category}_{name}_{variant}_{lod}_{format}",
  examples: [
    "char_hero_lod0.glb",
    "env_city_day_2k.ktx2",
    "prop_crate_a_1k.png",
    "anim_walk_fwd.glb",
  ],
  rules: [
    "Lowercase with underscores",
    "No spaces or special chars",
    "Descriptive but concise",
    "Consistent suffixes: _lod0, _lod1, _2k, _4k",
    "Version in filename for iterations: _v2",
  ],
} as const;

/** Validate asset filename against convention. */
export function validateFilename(filename: string): {
  valid: boolean;
  issues: string[];
} {
  const issues: string[] = [];
  const name = filename.toLowerCase();

  if (name.includes(" ")) issues.push("Contains spaces");
  if (/[A-Z]/.test(filename)) issues.push("Contains uppercase");
  if (/[^a-z0-9_.\-]/.test(name)) issues.push("Contains special characters");
  if (name.length > 100) issues.push("Too long (>100 chars)");
  if (/\d{4}-\d{2}-\d{2}/.test(name)) issues.push("Contains date — use version instead");

  // Check for common bad patterns
  if (/final|final2|final_final/i.test(filename)) issues.push("Vague 'final' naming");
  if (/untitled|copy|new/i.test(filename)) issues.push("Generic naming");

  return { valid: issues.length === 0, issues };
}

/** Asset budget categories. */
export interface AssetBudget {
  category: string;
  maxFileSize: number; // bytes
  maxCount: number;
  recommendedFormat: string;
}

export const ASSET_BUDGETS: AssetBudget[] = [
  { category: "hero-model", maxFileSize: 5 * 1024 * 1024, maxCount: 3, recommendedFormat: "GLB+Draco" },
  { category: "environment", maxFileSize: 10 * 1024 * 1024, maxCount: 5, recommendedFormat: "GLB+Meshopt" },
  { category: "prop", maxFileSize: 2 * 1024 * 1024, maxCount: 20, recommendedFormat: "GLB" },
  { category: "character", maxFileSize: 8 * 1024 * 1024, maxCount: 5, recommendedFormat: "GLB+Draco" },
  { category: "texture-4k", maxFileSize: 8 * 1024 * 1024, maxCount: 10, recommendedFormat: "KTX2" },
  { category: "texture-2k", maxFileSize: 2 * 1024 * 1024, maxCount: 30, recommendedFormat: "KTX2" },
  { category: "texture-1k", maxFileSize: 512 * 1024, maxCount: 50, recommendedFormat: "WebP/KTX2" },
  { category: "audio", maxFileSize: 5 * 1024 * 1024, maxCount: 10, recommendedFormat: "MP3/OGG" },
];

/** Check if asset exceeds budget. */
export function checkBudget(
  category: string,
  fileSize: number,
  count = 1
): { withinBudget: boolean; issues: string[] } {
  const budget = ASSET_BUDGETS.find(b => b.category === category);
  if (!budget) return { withinBudget: false, issues: [`Unknown category: ${category}`] };

  const issues: string[] = [];
  if (fileSize > budget.maxFileSize) {
    issues.push(`File too large: ${(fileSize / 1024 / 1024).toFixed(1)}MB > ${(budget.maxFileSize / 1024 / 1024).toFixed(1)}MB`);
  }
  if (count > budget.maxCount) {
    issues.push(`Too many: ${count} > ${budget.maxCount}`);
  }

  return { withinBudget: issues.length === 0, issues };
}

/** License types for 3D assets. */
export const LICENSE_TYPES = {
  "CC0": {
    name: "CC0 Public Domain",
    commercial: true,
    attribution: false,
    modification: true,
    redistribution: true,
    notes: "Best — no restrictions",
  },
  "CC-BY": {
    name: "CC Attribution",
    commercial: true,
    attribution: true,
    modification: true,
    redistribution: true,
    notes: "Must credit author",
  },
  "CC-BY-SA": {
    name: "CC Attribution ShareAlike",
    commercial: true,
    attribution: true,
    modification: true,
    redistribution: true,
    notes: "Must credit + share alike",
  },
  "CC-BY-NC": {
    name: "CC Attribution NonCommercial",
    commercial: false,
    attribution: true,
    modification: true,
    redistribution: true,
    notes: "No commercial use",
  },
  "CC-BY-NC-SA": {
    name: "CC Attribution NonCommercial ShareAlike",
    commercial: false,
    attribution: true,
    modification: true,
    redistribution: true,
    notes: "No commercial + share alike",
  },
  "Royalty-Free": {
    name: "Royalty-Free",
    commercial: true,
    attribution: false,
    modification: true,
    redistribution: false,
    notes: "Pay once, use many times — read license",
  },
  "Editorial": {
    name: "Editorial Use Only",
    commercial: false,
    attribution: true,
    modification: false,
    redistribution: false,
    notes: "News/education only — NOT for products",
  },
} as const;

/** Check if license allows commercial use. */
export function licenseAllowsCommercial(license: keyof typeof LICENSE_TYPES): boolean {
  return LICENSE_TYPES[license]?.commercial ?? false;
}

/** Generate ASSETS.md entry. */
export function generateAssetEntry(asset: {
  name: string;
  source: string;
  author: string;
  license: string;
  url?: string;
  date: string;
  notes?: string;
}): string {
  return `| ${asset.name} | ${asset.source} | ${asset.author} | ${asset.license} | ${asset.date} | ${asset.notes ?? ""} |`;
}

/** Asset manifest entry. */
export interface AssetManifestEntry {
  path: string;
  category: string;
  size: number;
  format: string;
  license: string;
  source: string;
  author: string;
}

/** Validate manifest completeness. */
export function validateManifest(entries: AssetManifestEntry[]): {
  valid: boolean;
  issues: string[];
} {
  const issues: string[] = [];

  for (const entry of entries) {
    if (!entry.path) issues.push(`Missing path: ${entry.author}/${entry.name}`);
    if (!entry.license) issues.push(`Missing license: ${entry.path}`);
    if (!entry.source) issues.push(`Missing source: ${entry.path}`);
    if (!entry.author) issues.push(`Missing author: ${entry.path}`);
  }

  // Check for duplicate paths
  const paths = entries.map(e => e.path);
  const duplicates = paths.filter((p, i) => paths.indexOf(p) !== i);
  if (duplicates.length > 0) {
    issues.push(`Duplicate paths: ${duplicates.join(", ")}`);
  }

  return { valid: issues.length === 0, issues };
}
