# Supply Chain Security

## Setup
```bash
cd src
npm install
npm run audit    # dependency audit
npm run check    # risk check
npm run sbom     # generate SBOM
```

## Files
- `audit.js` — npm audit + postinstall script detection + version pinning check
- `sbom.js` — CycloneDX SBOM generator from package-lock.json
- `check-deps.js` — native module and risky pattern detector
- `package.json` — example with exact versions
