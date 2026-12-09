# Security Audit Tool

Run: `node audit.js` or `npm run audit`

Scans all `.js`, `.ts`, `.html` files for:
- `nodeIntegration: true`
- `contextIsolation: false`
- `sandbox: false`
- `webSecurity: false`
- `<webview>` tags
- `remote` module usage
- `http://` URLs
- Missing CSP
- `eval` / `new Function`
- `shell: true` in child_process

Exit codes:
- `0` = pass or warnings only
- `1` = critical findings
