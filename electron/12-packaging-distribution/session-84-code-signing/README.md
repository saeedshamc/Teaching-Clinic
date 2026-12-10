# جلسه ۸۴ — Code Signing

## اهداف یادگیری
- چرا code signing مهم است
- Windows code signing (Authenticode)
- macOS code signing (Developer ID)
- Linux signing (GPG, deb/rpm)
- Certificate types و خرید
- CI/CD signing

## پیش‌نیازها
- جلسه‌های ۷۸-۸۳: packaging

## مدت زمان پیشنهادی
۵۰ دقیقه

## چرا Code Signing؟

- **Windows**: SmartScreen warning بدون signature
- **macOS**: Gatekeeper block بدون signature + notarization
- **Linux**: package integrity verification
- User trust: signed apps = legitimate

## Windows Code Signing

```yaml
win:
  certificateFile: build/cert.pfx
  certificatePassword: ${env.CERT_PASSWORD}
  signingHashAlgorithms: [sha256]
  # یا Azure Trusted Signing:
  azureSignOptions:
    publisherName: "Your Company"
    endpoint: "https://eus.codesigning.azure.net/"
    certificateProfileName: "YourProfile"
    codeSigningAccountName: "YourAccount"
```

### Certificate Types
- **OV** (Organization Validation) — ~$200-400/year
- **EV** (Extended Validation) — ~$400-800/year، instant SmartScreen reputation
- **Azure Trusted Signing** — newer, ~$10/month

## macOS Code Signing

```yaml
mac:
  identity: "Developer ID Application: Your Name (TEAMID)"
  hardenedRuntime: true
  gatekeeperAssess: false
  entitlements: build/entitlements.mac.plist
  entitlementsInherit: build/entitlements.mac.plist
```

### Requirements
- Apple Developer Program ($99/year)
- "Developer ID Application" certificate
- Keychain access for signing

## Linux Signing

```yaml
linux:
  # deb signing
  maintainer: "Name <email>"
  # rpm signing
  # GPG key for package verification
```

## CI/CD Signing

### GitHub Actions (Windows)
```yaml
- name: Sign Windows
  uses: azure/artifact-signing-action@v1
  with:
    endpoint: ${{ secrets.AZURE_SIGNING_ENDPOINT }}
    certificate-profile-name: ${{ secrets.CERT_PROFILE }}
    files-folder: dist/
    files-folder-filter: "*.exe"
    files-folder-filter-mode: include
    files-folder-recurse: true
    file-digest: SHA256
    timestamp-rfc3161: http://timestamp.acs.microsoft.com
    timestamp-digest: SHA256
```

### macOS
```yaml
- name: Sign macOS
  env:
    CSC_LINK: ${{ secrets.MAC_CERT_BASE64 }}
    CSC_KEY_PASSWORD: ${{ secrets.MAC_CERT_PASSWORD }}
  run: npx electron-builder --mac
```

## کد جلسه
`src/` — پروژه با:
- `electron-builder.yml` با signing config برای هر پلتفرم
- `scripts/sign.js` — اسکریپت signing دستی
- `.env.example` — env vars برای certificates
- `build/` — placeholder برای certificates

## نکات
- هرگز certificate را در git commit نکنید!
- `CSC_LINK` / `CSC_KEY_PASSWORD` در CI secrets
- `timestamp-rfc3161` برای long-term validity
- EV certificate برای instant SmartScreen trust
- macOS notarization بعد از signing (جلسه بعد)

## جمع‌بندی
- Code signing = trust + integrity
- Windows: OV/EV cert یا Azure Trusted Signing
- macOS: Developer ID + notarization
- Linux: GPG keys برای packages
- جلسه بعد: Notarization و Capstone
