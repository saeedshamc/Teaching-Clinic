# راه‌حل تمرین‌های جلسهٔ ۱۱۲

## ۱. Scan code

```ts
const code = `
  const r = new THREE.WebGLRenderer();
  renderer.outputEncoding = THREE.sRGBEncoding;
`;
const report = scanForLegacy(code);
expect(report.summary.total).toBe(3); // WebGLRenderer + outputEncoding + sRGBEncoding
```

## ۲. Auto-fix

```ts
const code = 'const rad = THREE.Math.degToRad(45);';
const { code: fixed } = autoFix(code);
expect(fixed).toContain('THREE.MathUtils.degToRad');
```

## ۳. Migration report

```ts
const report = scanForLegacy(complexSource, 'src/app.ts');
const guide = generateMigrationGuide(report);
// guide has sections for breaking/deprecated/warning
```

## ۴. Rule coverage

```ts
MIGRATION_RULES.push({
  pattern: /THREE\.SphereGeometry/g,
  deprecated: 'THREE.SphereGeometry',
  replacement: 'THREE.SphereGeometry(radius, widthSeg, heightSeg)',
  severity: 'warning',
});
```

## ۵. Multi-file scan

```ts
async function scanProject(files: string[]): Promise<MigrationReport[]> {
  return Promise.all(files.map(f => scanForLegacy(await readFile(f), f)));
}
```

## ۶. Severity filter

```ts
const breakingOnly = report.issues.filter(i => i.rule.severity === 'breaking');
```

## ۷. CI integration

```bash
# package.json
"scripts": {
  "check-legacy": "tsx scripts/check-legacy.ts"
}
# scripts/check-legacy.ts
const report = scanForLegacy(code);
if (report.summary.breaking > 0) process.exit(1);
```

## ۸. Custom rules

```ts
const CUSTOM_RULE: MigrationRule = {
  pattern: /myOldAPI/g,
  deprecated: 'myOldAPI',
  replacement: 'myNewAPI',
  severity: 'breaking',
};
MIGRATION_RULES.push(CUSTOM_RULE);
```
