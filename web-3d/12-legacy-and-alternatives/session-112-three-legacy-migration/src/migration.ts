// Three.js legacy migration — detect deprecated APIs, suggest replacements.

export interface MigrationRule {
  pattern: RegExp;
  deprecated: string;
  replacement: string;
  severity: 'breaking' | 'deprecated' | 'warning';
  notes?: string;
}

export const MIGRATION_RULES: MigrationRule[] = [
  // Renderers
  {
    pattern: /new\s+THREE\.WebGLRenderer\s*\(/g,
    deprecated: 'THREE.WebGLRenderer',
    replacement: 'THREE.WebGPURenderer (from three/webgpu)',
    severity: 'deprecated',
    notes: 'WebGLRenderer still works but is legacy. Use WebGPURenderer for new projects.',
  },
  // Materials
  {
    pattern: /new\s+THREE\.ShaderMaterial\s*\(/g,
    deprecated: 'THREE.ShaderMaterial',
    replacement: 'THREE.NodeMaterial + TSL',
    severity: 'deprecated',
    notes: 'Convert GLSL strings to TSL node graphs.',
  },
  {
    pattern: /onBeforeCompile/g,
    deprecated: 'material.onBeforeCompile',
    replacement: 'TSL node graph (material.positionNode, etc.)',
    severity: 'deprecated',
    notes: 'onBeforeCompile is fragile. TSL is the modern approach.',
  },
  // Color management
  {
    pattern: /sRGBEncoding/g,
    deprecated: 'sRGBEncoding',
    replacement: 'renderer.outputColorSpace = THREE.SRGBColorSpace',
    severity: 'breaking',
    notes: 'Removed in r152. Use outputColorSpace instead.',
  },
  {
    pattern: /renderer\.outputEncoding\s*=/g,
    deprecated: 'renderer.outputEncoding',
    replacement: 'renderer.outputColorSpace',
    severity: 'breaking',
    notes: 'outputEncoding removed in r152.',
  },
  // Geometry
  {
    pattern: /new\s+THREE\.Geometry\s*\(/g,
    deprecated: 'THREE.Geometry',
    replacement: 'THREE.BufferGeometry',
    severity: 'breaking',
    notes: 'Geometry removed in r154. Use BufferGeometry.',
  },
  {
    pattern: /THREE\.BoxGeometry\s*\(\s*\)/g,
    deprecated: 'THREE.BoxGeometry()',
    replacement: 'THREE.BoxGeometry(width, height, depth)',
    severity: 'warning',
    notes: 'BoxGeometry now requires dimensions.',
  },
  // Loaders
  {
    pattern: /THREE\.JSONLoader/g,
    deprecated: 'THREE.JSONLoader',
    replacement: 'THREE.GLTFLoader',
    severity: 'breaking',
    notes: 'JSONLoader removed. Use GLTFLoader for .gltf/.glb.',
  },
  {
    pattern: /THREE\.ColladaLoader/g,
    deprecated: 'THREE.ColladaLoader',
    replacement: 'THREE.GLTFLoader',
    severity: 'deprecated',
    notes: 'Collada deprecated. Convert to glTF.',
  },
  // Math
  {
    pattern: /THREE\.Math\.degToRad/g,
    deprecated: 'THREE.Math.degToRad',
    replacement: 'THREE.MathUtils.degToRad',
    severity: 'deprecated',
    notes: 'Moved to MathUtils in r113.',
  },
  {
    pattern: /THREE\.Math\.radToDeg/g,
    deprecated: 'THREE.Math.radToDeg',
    replacement: 'THREE.MathUtils.radToDeg',
    severity: 'deprecated',
    notes: 'Moved to MathUtils in r113.',
  },
  // Lights
  {
    pattern: /THREE\.PointLight\s*\(\s*0x/g,
    deprecated: 'THREE.PointLight(color)',
    replacement: 'THREE.PointLight(color, intensity, distance, decay)',
    severity: 'warning',
    notes: 'Physical light units changed in r155. Check intensity.',
  },
  // Camera
  {
    pattern: /camera\.aspect\s*=\s*window\.innerWidth/g,
    deprecated: 'Manual aspect update',
    replacement: 'renderer.setSize() handles aspect',
    severity: 'warning',
    notes: 'Use renderer.setSize() for automatic aspect.',
  },
];

export interface MigrationIssue {
  line: number;
  column: number;
  rule: MigrationRule;
  match: string;
  context: string;
}

export interface MigrationReport {
  file: string;
  issues: MigrationIssue[];
  summary: {
    total: number;
    breaking: number;
    deprecated: number;
    warning: number;
  };
}

// Scan source code for legacy APIs.
export function scanForLegacy(source: string, filename = 'unknown.ts'): MigrationReport {
  const issues: MigrationIssue[] = [];
  const lines = source.split('\n');

  for (let lineIdx = 0; lineIdx < lines.length; lineIdx++) {
    const line = lines[lineIdx];
    for (const rule of MIGRATION_RULES) {
      rule.pattern.lastIndex = 0;
      let match;
      while ((match = rule.pattern.exec(line)) !== null) {
        issues.push({
          line: lineIdx + 1,
          column: match.index + 1,
          rule,
          match: match[0],
          context: line.trim(),
        });
      }
    }
  }

  const summary = {
    total: issues.length,
    breaking: issues.filter(i => i.rule.severity === 'breaking').length,
    deprecated: issues.filter(i => i.rule.severity === 'deprecated').length,
    warning: issues.filter(i => i.rule.severity === 'warning').length,
  };

  return { file: filename, issues, summary };
}

// Auto-fix simple replacements (safe ones only).
export function autoFix(source: string): { code: string; fixes: number } {
  let fixes = 0;
  let code = source;

  // Safe auto-fixes (no logic change)
  const safeFixes: [RegExp, string][] = [
    [/THREE\.Math\.degToRad/g, 'THREE.MathUtils.degToRad'],
    [/THREE\.Math\.radToDeg/g, 'THREE.MathUtils.radToDeg'],
    [/renderer\.outputEncoding/g, 'renderer.outputColorSpace'],
  ];

  for (const [pattern, replacement] of safeFixes) {
    const before = code;
    code = code.replace(pattern, replacement);
    if (code !== before) fixes++;
  }

  return { code, fixes };
}

// Generate migration guide for a report.
export function generateMigrationGuide(report: MigrationReport): string {
  const lines: string[] = [
    `# Migration Guide: ${report.file}`,
    '',
    `## Summary`,
    `- Total issues: ${report.summary.total}`,
    `- Breaking: ${report.summary.breaking}`,
    `- Deprecated: ${report.summary.deprecated}`,
    `- Warnings: ${report.summary.warning}`,
    '',
    '## Issues',
  ];

  const bySeverity = {
    breaking: report.issues.filter(i => i.rule.severity === 'breaking'),
    deprecated: report.issues.filter(i => i.rule.severity === 'deprecated'),
    warning: report.issues.filter(i => i.rule.severity === 'warning'),
  };

  for (const [severity, issues] of Object.entries(bySeverity)) {
    if (issues.length === 0) continue;
    lines.push('', `### ${severity.toUpperCase()} (${issues.length})`);
    for (const issue of issues) {
      lines.push(`- Line ${issue.line}: \`${issue.match}\` → ${issue.rule.replacement}`);
      if (issue.rule.notes) lines.push(`  - ${issue.rule.notes}`);
    }
  }

  return lines.join('\n');
}
