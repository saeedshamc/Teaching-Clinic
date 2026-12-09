# جلسه ۶۷ — Capstone: ممیزی امنیتی جامع

## اهداف یادگیری
- چک‌لیست کامل امنیتی Electron
- ابزارهای اسکن خودکار
- تست نفوذ (pen test) روی اپ خودتان
- گزارش امنیتی و remediation plan

## پیش‌نیازها
- همهٔ جلسات ۶۱–۶۶

## مدت زمان پیشنهادی
۷۵ دقیقه

## چک‌لیست امنیتی کامل

### Process Security
- [ ] `contextIsolation: true` در همهٔ windows
- [ ] `nodeIntegration: false` در همهٔ windows
- [ ] `sandbox: true` در همهٔ windows
- [ ] `webSecurity: true`
- [ ] `allowRunningInsecureContent: false`
- [ ] preload scripts audit شده و حداقلی
- [ ] هیچ `remote` module
- [ ] هیچ `webview` tag

### Content Security
- [ ] CSP فعال با `default-src 'self'`
- [ ] `object-src 'none'`
- [ ] `base-uri 'none'`
- [ ] Permissions Policy فعال
- [ ] `setPermissionRequestHandler` با whitelist

### IPC Security
- [ ] همهٔ IPC calls validate شده (zod/joi)
- [ ] rate limiting روی IPC
- [ ] audit logging
- [ ] senderFrame validation
- [ ] هیچ `ipcRenderer` مستقیم expose نشده

### Navigation Security
- [ ] `will-navigate` handler
- [ ] `setWindowOpenHandler` → external browser
- [ ] `certificate-error` handler
- [ ] remote content در window جداگانه

### Supply Chain
- [ ] `package-lock.json` commit شده
- [ ] `npm ci` در CI
- [ ] `npm audit` در CI
- [ ] SBOM تولید شده
- [ ] exact versions برای critical deps

### Build Security
- [ ] Fuses flipped (RunAsNode OFF, etc.)
- [ ] ASAR integrity validation
- [ ] Code signing
- [ ] Notarization (macOS)

## ابزارهای اسکن خودکار

```bash
# 1. Electron security checklist
npx electron-security-checklist

# 2. npm audit
npm audit --audit-level=high

# 3. بررسی webPreferences
# grep برای nodeIntegration: true, contextIsolation: false

# 4. بررسی remote content
# grep برای loadURL با http://

# 5. SBOM
cyclonedx-npm --output-file sbom.json
```

## تست نفوذ دستی

### تست ۱: XSS در renderer
```js
// در DevTools console:
document.body.innerHTML = '<img src=x onerror="alert(window.api)">';
// باید کار نکند چون api فقط functions است
```

### تست ۲: IPC injection
```js
// در renderer:
window.api.addNote({title: "test", __proto__: {polluted: true}});
// باید reject شود
```

### تست ۳: Path traversal
```js
window.api.checkFile("../../../etc/passwd");
// باید reject شود
```

### تست ۴: Navigation bypass
```js
// کلیک روی لینک خارجی — باید به browser سیستم برود نه window داخلی
```

## کد جلسه
`src/` — یک `security-audit.js` که همهٔ چک‌ها را خودکار انجام می‌دهد + `SECURITY.md` template برای گزارش.

## گزارش امنیتی

```markdown
# Security Audit Report

## Summary
- Date: 2024-XX-XX
- Auditor: [name]
- Scope: [app name] v[version]

## Findings
| Severity | Issue | Location | Status |
|----------|-------|----------|--------|
| High | nodeIntegration=true | main.js:45 | Fixed |
| Medium | Missing CSP | index.html | Fixed |
| Low | Outdated dep | package.json | Open |

## Recommendations
1. ...
2. ...
```

## جمع‌بندی فاز ۶
این آخرین جلسهٔ فاز ۶ بود. فاز ۶ شامل:
- `08-native-modules-child-processes` (۶ جلسه): child_process، workers، utilityProcess، native addons، sidecars
- `09-security` (۸ جلسه): isolation، CSP، fuses، remote content، IPC validation، supply chain، audit

**فاز بعدی — فاز ۷: Testing & Performance (جلسات ۶۸–۷۷)**
