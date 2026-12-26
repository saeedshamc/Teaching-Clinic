# جلسهٔ ۴۹ — Pipeline Security: Least-Privilege Tokens، OIDC، Supply Chain

## اهداف یادگیری
- principle of least privilege برای CI tokens
- OIDC برای cloud auth بدون long-lived secrets
- supply chain security: pinning، signing، provenance
- securing self-hosted runners و forks

## پیش‌نیازها
- session-35 (secrets)، 37 (self-hosted)، 43 (scanning)

## مدت پیشنهادی: ۷۵ دقیقه

## مبحث ۱ — چرا pipeline security مهم است

Pipeline = کد شما + secrets + دسترسی به cloud. اگر pipeline compromis شود = secrets leak + infrastructure access.

## مبحث ۲ — Least-privilege tokens

```yaml
# GitHub Token permissions — فقط آنچه لازم است
permissions:
  contents: read        # checkout
  packages: write       # push image به GHCR
  id-token: write       # OIDC برای cloud
  # بقیه را ندهید!
```

به‌جای `GITHUB_TOKEN` با دسترسی کامل، per-job permissions تعریف کنید.

GitHub Environment tokens هم scoped هستند.

## مبحث ۳ — OIDC: بدون long-lived secrets

به‌جای ذخیره AWS keys در secrets، از OIDC استفاده کنید:

```yaml
permissions:
  id-token: write
  contents: read

steps:
  - uses: aws-actions/configure-aws-credentials@v4
    with:
      role-to-assume: arn:aws:iam::123456789:role/GitHubDeployRole
      aws-region: us-east-1
```

GitHub یک OIDC token موقت می‌دهد که AWS trust policy آن را verify می‌کند — **بدون stored credentials**.

مزایا:
- secret rotation لازم نیست
- token کوتاه‌عمر (minutes)
- audit trail بهتر

## مبحث ۴ — Supply chain security

### Pin actions با SHA

```yaml
# ضعیف — tag می‌تواند عوض شود
- uses: actions/checkout@v4

# قوی — SHA immutable
- uses: actions/checkout@11bd71901bbe5b1630ceea73d27597364c9af683 # v4.2.2
```

یا از_dependabot برای update خودکار SHA.

### Image signing (cosign)

```bash
cosign sign ghcr.io/org/app@sha256:...
# verify:
cosign verify ghcr.io/org/app:tag \
  --certificate-identity=... --certificate-oidc-issuer=...
```

### SLSA provenance

GitHub Artifact Attestations — build provenance را attest می‌کند.

## مبحث ۵ — securing forks و PRs

```yaml
# workflow روی fork PR → secrets در دسترس نیست (خوب)
# ولی self-hosted runner روی fork PR = خطرناک!

jobs:
  untrusted:
    if: github.event.pull_request.head.repo.full_name != github.repository
    runs-on: ubuntu-latest   # hosted، نه self-hosted
```

## مبحث ۶ — پیاده‌سازی

`src/secure-deploy.yml` — workflow با OIDC + least-privilege permissions + SHA-pinned actions.
`src/oidc-trust-policy.json` — نمونه AWS trust policy.
`src/supply-chain-checklist.md` — checklist کامل.

## کد
- workflow امن + trust policy + checklist

## چه چیزهایی خراب می‌شود
| مشکل | علت | راه‌حل |
|---|---|---|
| OIDC token reject | trust policy اشتباه | audience/subject را چک کنید |
| action update failure | SHA pin قدیمی | dependabot برای actions |
| permissions denied | permission کم | فقط آنچه لازم را بدهید |
| fork PR secrets leak | اشتباه در config | secrets در fork PR در دسترس نیست — ولی workflow را review کنید |
| supply chain attack | unpinned action | SHA pin + review |

## بهترین Practices checklist
- [ ] `permissions:` per-job، نه global full
- [ ] OIDC برای cloud auth
- [ ] actions با SHA pin
- [ ] secrets minimization
- [ ] self-hosted فقط برای trusted code
- [ ] image signing برای production artifacts
- [ ] dependency review action در PR

## جمع‌بندی

Pipeline را از «automation» به «secure automation» تبدیل کردید — OIDC و least-privilege کلیدی‌اند.

**جلسهٔ بعدی:** session-50 — Pipeline Performance و IaC Introduction (پایان فاز ۳)

## لینک‌های مرتبط
- session-35 — secrets management
- session-43 — security scanning
- `dotnet/19-devops-cloud` — Azure OIDC
