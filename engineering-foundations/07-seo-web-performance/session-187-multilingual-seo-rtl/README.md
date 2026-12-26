# جلسهٔ ۱۸۷ — Multilingual SEO & RTL

## اهداف یادگیری
- hreflang برای multilingual sites
- x-default برای language detection
- RTL (Right-to-Left) برای Persian/Arabic
- dir attribute و CSS RTL
- Persian text normalization
- International SEO best practices

## پیش‌نیازها
- session-186 (Next.js sitemaps/OG)

## مدت پیشنهادی: ۷۵ دقیقه

## مبحث ۱ — hreflang چیست

hreflang به Google می‌گوید کدام version از page برای کدام language/country است:

```html
<link rel="alternate" hreflang="en-US" href="https://example.com/en/about">
<link rel="alternate" hreflang="fa-IR" href="https://example.com/fa/about">
<link rel="alternate" hreflang="x-default" href="https://example.com/en/about">
```

**قوانین:**
- هر page باید self-referencing hreflang داشته باشد
- Return links باید دوطرفه باشند (A→B و B→A)
- x-default برای users که language match ندارند
- استفاده از ISO 639-1 + ISO 3166-1 (en-US, fa-IR)

## مبحث ۲ — hreflang در HTML

```html
<head>
  <link rel="alternate" hreflang="en" href="https://example.com/en/page">
  <link rel="alternate" hreflang="fa" href="https://example.com/fa/page">
  <link rel="alternate" hreflang="x-default" href="https://example.com/en/page">
</head>
```

## مبحث ۳ — hreflang در Sitemap

```xml
<url>
  <loc>https://example.com/en/about</loc>
  <xhtml:link rel="alternate" hreflang="en" href="https://example.com/en/about"/>
  <xhtml:link rel="alternate" hreflang="fa" href="https://example.com/fa/about"/>
  <xhtml:link rel="alternate" hreflang="x-default" href="https://example.com/en/about"/>
</url>
<url>
  <loc>https://example.com/fa/about</loc>
  <xhtml:link rel="alternate" hreflang="en" href="https://example.com/en/about"/>
  <xhtml:link rel="alternate" hreflang="fa" href="https://example.com/fa/about"/>
</url>
```

## مبحث ۴ — RTL برای Persian/Arabic

```html
<html lang="fa" dir="rtl">
```

**RTL languages:** Arabic, Persian (Farsi), Hebrew, Urdu, Pashto, Sindhi

### CSS RTL

```css
[dir="rtl"] {
  direction: rtl;
  text-align: right;
}

/* Flip directional properties */
[dir="rtl"] .ml-4 { margin-left: 0; margin-right: 1rem; }
[dir="rtl"] .icon-arrow { transform: scaleX(-1); }
```

### Logical Properties (modern approach)

```css
/* Instead of margin-left */
margin-inline-start: 1rem;  /* automatically flips for RTL */
margin-inline-end: 1rem;
padding-inline-start: 1rem;
border-inline-start: 1px solid;
```

## مبحث ۵ — Persian SEO Specifics

### Text Normalization

```python
# Normalize Persian text
def normalize_persian(text):
    # Remove tatweel (kashida)
    text = text.replace('\u0640', '')
    # Arabic yeh → Persian yeh
    text = text.replace('\u064A', '\u06CC')
    # Arabic kaf → Persian kaf
    text = text.replace('\u0643', '\u06A9')
    # Remove diacritics
    for char in ['\u064B', '\u064C', '\u064D', '\u064E', '\u064F', '\u0650']:
        text = text.replace(char, '')
    return text
```

### Persian Keywords

```
Base: "python"
Variations: "پایتون", "آموزش پایتون", "پایتون چیست", "برنامه نویسی پایتون"
```

## مبحث ۶ — کد

`src/i18n_seo.py`:
- `LanguageConfig` — language configuration
- `HreflangEntry` — hreflang links
- `MultilingualPage` — multilingual page with translations
- `RTLHelper` — RTL detection, dir attribute, CSS overrides
- `HreflangGenerator` — generate hreflang HTML, Next.js config, sitemap
- `PersianSEO` — Persian keywords, text normalization, meta tags

`src/test_i18n_seo.py` — ۱۰ تست.

## مبحث ۷ — چه چیزهایی خراب می‌شود

| مشکل | علت | راه‌حل |
|---|---|---|
| Wrong language shown | Missing hreflang | Add hreflang links |
| Duplicate content | Same content, no hreflang | Use hreflang + canonical |
| RTL broken | Missing dir="rtl" | Add dir attribute |
| Persian text issues | Arabic chars | Normalize Persian text |
| x-default missing | No fallback | Add x-default hreflang |

## کد
- i18n SEO + RTL utilities — ۱۰ تست پاس

## بهترین Practices
- [ ] hreflang برای all language versions
- [ ] x-default برای fallback
- [ ] Return links دوطرفه
- [ ] dir="rtl" برای Persian/Arabic
- [ ] CSS logical properties
- [ ] Persian text normalization
- [ ] Persian keywords research
- [ ] Test in GSC international targeting

## جمع‌بندی

Multilingual SEO و RTL برای Persian sites را آموختید — hreflang، dir attribute، و Persian-specific optimizations.

**جلسهٔ بعدی:** session-188 — Site Migrations & Redirects

## لینک‌های مرتبط
- session-186 — Next.js sitemaps
- session-168 — canonical tags
- session-169 — redirects
- session-194 — SEO audit report
