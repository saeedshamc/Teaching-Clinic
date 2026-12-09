# Security Audit Report Template

## Summary
- **Date:** YYYY-MM-DD
- **Auditor:** [name]
- **App:** [name] v[version]
- **Scope:** [files/dirs audited]

## Automated Scan Results
```
[Paste output of: node audit.js]
```

## Manual Checklist

### Process Security
- [ ] contextIsolation: true in all windows
- [ ] nodeIntegration: false in all windows
- [ ] sandbox: true in all windows
- [ ] webSecurity: true
- [ ] allowRunningInsecureContent: false
- [ ] preload scripts audited and minimal

### Content Security
- [ ] CSP active with default-src 'self'
- [ ] object-src 'none'
- [ ] base-uri 'none'
- [ ] Permissions Policy active
- [ ] setPermissionRequestHandler with whitelist

### IPC Security
- [ ] All IPC inputs validated
- [ ] Rate limiting on IPC
- [ ] Audit logging enabled
- [ ] senderFrame validation
- [ ] No raw ipcRenderer exposed

### Navigation Security
- [ ] will-navigate handler
- [ ] setWindowOpenHandler → external browser
- [ ] certificate-error handler
- [ ] Remote content in separate windows

### Supply Chain
- [ ] package-lock.json committed
- [ ] npm ci in CI
- [ ] npm audit in CI
- [ ] SBOM generated
- [ ] Exact versions for critical deps

### Build Security
- [ ] Fuses flipped
- [ ] ASAR integrity validation
- [ ] Code signing
- [ ] Notarization (macOS)

## Findings
| Severity | Issue | Location | Status | Notes |
|----------|-------|----------|--------|-------|
| | | | | |

## Penetration Test Results
| Test | Expected | Actual | Pass? |
|------|----------|--------|-------|
| XSS in renderer | Blocked | | |
| IPC injection | Rejected | | |
| Path traversal | Blocked | | |
| Navigation bypass | External | | |

## Recommendations
1.
2.
3.

## Sign-off
- [ ] All critical findings resolved
- [ ] All high findings resolved or accepted
- [ ] Ready for production release
