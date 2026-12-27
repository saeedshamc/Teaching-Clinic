/**
 * Asset governance utilities: naming, size budgets, license tracking.
 * Pure functions — vitest-testable.
 */

export interface AssetEntry {
  path: string;
  bytes: number;
  license: string; // e.g. "CC0", "CC-BY-4.0", "procedural", "own"
  source: string;  // URL or "generated"
  author: string;
}

export interface AssetRule {
  maxBytes: number;          // per-file hard limit
  warnBytes: number;         // warn threshold
  allowedExtensions: string[];
  namingPattern: RegExp;     // e.g. lowercase-kebab
}

export const DEFAULT_RULES: AssetRule = {
  maxBytes: 5 * 1024 * 1024,       // 5 MB per file
  warnBytes: 1024 * 1024,          // warn above 1 MB
  allowedExtensions: [
    ".glb", ".gltf", ".ktx2", ".basis",
    ".png", ".jpg", ".jpeg", ".webp", ".svg",
    ".mp3", ".ogg", ".wav",
    ".hdr", ".exr",
    ".glsl", ".wgsl", ".tsl",
    ".bin", ".json",
  ],
  namingPattern: /^[a-z0-9]+(-[a-z0-9]+)*$/,
};

export type IssueSeverity = "error" | "warning" | "info";

export interface AssetIssue {
  path: string;
  severity: IssueSeverity;
  message: string;
}

/** Validate a single asset file against the rules. */
export function validateAssetFile(
  path: string,
  bytes: number,
  rules: AssetRule = DEFAULT_RULES
): AssetIssue[] {
  const issues: AssetIssue[] = [];
  const name = path.split("/").pop() ?? path;
  const ext = name.includes(".") ? "." + name.split(".").pop()!.toLowerCase() : "";

  if (!rules.allowedExtensions.includes(ext)) {
    issues.push({
      path, severity: "error",
      message: `Extension '${ext}' not allowed for web 3D assets`,
    });
  }

  if (bytes > rules.maxBytes) {
    issues.push({
      path, severity: "error",
      message: `File too large: ${(bytes / 1048576).toFixed(1)} MB > ${rules.maxBytes / 1048576} MB limit`,
    });
  } else if (bytes > rules.warnBytes) {
    issues.push({
      path, severity: "warning",
      message: `Large file: ${(bytes / 1048576).toFixed(1)} MB — consider compressing`,
    });
  }

  const stem = name.replace(/\.[^.]+$/, "");
  if (!rules.namingPattern.test(stem)) {
    issues.push({
      path, severity: "warning",
      message: `Name '${stem}' should be lowercase kebab-case`,
    });
  }

  return issues;
}

/** Check that every asset has a license entry. */
export function validateLicenses(
  assets: AssetEntry[]
): AssetIssue[] {
  const issues: AssetIssue[] = [];
  for (const a of assets) {
    if (!a.license || a.license === "unknown") {
      issues.push({
        path: a.path, severity: "error",
        message: "Missing license — record source/license in ASSETS.md",
      });
    }
    if (!a.source) {
      issues.push({
        path: a.path, severity: "warning",
        message: "Missing source attribution",
      });
    }
    if (a.license.startsWith("CC-BY") && !a.author) {
      issues.push({
        path: a.path, severity: "warning",
        message: "CC-BY license requires author attribution",
      });
    }
  }
  return issues;
}

/** Generate ASSETS.md content from entries. */
export function generateAssetsMd(assets: AssetEntry[]): string {
  const lines = [
    "# Assets — Licenses & Sources",
    "",
    "| File | License | Author | Source | Size |",
    "|------|---------|--------|--------|------|",
  ];
  for (const a of assets) {
    const sizeKb = (a.bytes / 1024).toFixed(0);
    lines.push(`| ${a.path} | ${a.license} | ${a.author} | ${a.source} | ${sizeKb} KB |`);
  }
  lines.push("");
  return lines.join("\n");
}

/** Check if a path should be git-ignored for asset hygiene. */
export function shouldIgnore(path: string): boolean {
  const p = path.replace(/\\/g, "/");
  const segs = p.split("/");
  return (
    p.startsWith("node_modules/") ||
    segs.includes("dist") ||
    segs.includes("build") ||
    segs.includes("cache") ||
    p.endsWith(".env") ||
    p.endsWith(".log") ||
    p.includes(".blend1")
  );
}
