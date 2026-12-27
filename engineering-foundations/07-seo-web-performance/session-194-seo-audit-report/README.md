# جلسهٔ ۱۹۴ — SEO Audit Report

## اهداف یادگیری
- Comprehensive SEO audit
- Technical SEO audit
- On-page SEO audit
- Performance audit
- Accessibility audit
- Structured data audit
- Report generation (JSON/HTML)

## پیش‌نیازها
- همهٔ فاز ۱۱ sessions

## مدت پیشنهادی: ۸۰ دقیقه

## مبحث ۱ — SEO Audit چیست

Comprehensive review از site برای identify و fix SEO issues:

```
Technical SEO → Crawlability, indexability, site speed
On-Page SEO → Content, meta tags, headings, images
Off-Page SEO → Backlinks, authority (manual)
Performance → Core Web Vitals
Accessibility → WCAG compliance
Structured Data → Schema markup
```

## مبحث ۲ — Audit Categories

| Category | Weight | Checks |
|---|---|---|
| **Technical SEO** | 25% | robots.txt, canonical, HTTPS, redirects |
| **On-Page SEO** | 25% | title, meta, headings, images, content |
| **Performance** | 20% | LCP, INP, CLS, page speed |
| **Accessibility** | 15% | alt text, labels, headings, contrast |
| **Structured Data** | 15% | schema types, validation |

## مبحث ۳ — Audit Findings

Each finding has:
- **Category** — technical, onpage, performance, etc.
- **Severity** — critical, high, medium, low, info
- **Title** — brief description
- **Description** — detailed explanation
- **Impact** — SEO impact
- **Fix** — how to fix
- **Evidence** — proof (HTML snippet, metric value)

## مبحث ۴ — Scoring

```
Score = 100 - (critical*30 + high*20 + medium*10 + low*5)
Grade: A (90+), B (80+), C (70+), D (60+), F (<60)
```

## مبحث ۵ — Report Output

### JSON

```json
{
  "url": "https://example.com",
  "overall_score": 85,
  "overall_grade": "B",
  "scores": {
    "technical_seo": {"score": 90, "grade": "A"},
    "onpage_seo": {"score": 80, "grade": "B"},
    ...
  },
  "recommendations": ["Fix critical issues", "Improve performance"]
}
```

### HTML

Formatted report with:
- Overall score and grade
- Category breakdown
- Findings by severity
- Recommendations

## مبحث ۶ — کد

`src/seo_audit.py`:
- `AuditFinding` — single finding
- `AuditScore` — category score
- `SEOAuditReport` — complete report
- `SEOAuditor` — audit technical, onpage, performance, accessibility, structured data

`src/test_seo_audit.py` — ۱۶ تست.

## مبحث ۷ — Audit Checklist

### Technical SEO
- [ ] HTTPS enabled
- [ ] robots.txt valid
- [ ] sitemap.xml submitted
- [ ] Canonical tags correct
- [ ] No redirect chains
- [ ] Mobile-friendly
- [ ] Page speed acceptable

### On-Page SEO
- [ ] Title tags (50-60 chars)
- [ ] Meta descriptions (150-160 chars)
- [ ] H1 per page
- [ ] Heading hierarchy
- [ ] Image alt text
- [ ] Internal linking
- [ ] Content quality

### Performance
- [ ] LCP ≤ 2.5s
- [ ] INP ≤ 200ms
- [ ] CLS ≤ 0.1
- [ ] Page weight reasonable
- [ ] No render-blocking

### Accessibility
- [ ] Alt text on images
- [ ] Form labels
- [ ] Heading structure
- [ ] Color contrast
- [ ] Keyboard navigation

### Structured Data
- [ ] JSON-LD present
- [ ] Schema types appropriate
- [ ] Valid markup
- [ ] Rich result eligible

## مبحث ۸ — چه چیزهایی خراب می‌شود

| مشکل | علت | راه‌حل |
|---|---|---|
| Low score | Many issues | Prioritize by severity |
| False positives | Regex limitations | Manual review |
| Missing data | No metrics provided | Run Lighthouse first |
| Incomplete audit | Missing categories | Add all categories |

## کد
- Comprehensive SEO auditor — ۱۶ تست پاس

## بهترین Practices
- [ ] Run audit before major changes
- [ ] Prioritize critical/high issues
- [ ] Track scores over time
- [ ] Compare with competitors
- [ ] Document findings
- [ ] Create action plan
- [ ] Re-audit after fixes
- [ ] Monitor in GSC

## جمع‌بندی

SEO audit report generator را پیاده کردید — comprehensive audit با technical، onpage، performance، accessibility، و structured data checks.

**فاز ۱۱ کامل شد — جلسهٔ بعدی فاز ۱۲: Capstone Projects**

## لینک‌های مرتبط
- session-177 — CWV overview
- session-191 — Lighthouse audits
- session-193 — mobile & accessibility
- session-194 — SEO audit report
