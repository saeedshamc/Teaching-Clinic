# جلسهٔ ۱۹۳ — Mobile & Accessibility as Ranking Factors

## اهداف یادگیری
- Mobile-first indexing
- Mobile-friendly requirements
- Accessibility (WCAG) as ranking factor
- Touch targets و font sizes
- Accessibility audits
- Mobile + accessibility checklist

## پیش‌نیازها
- session-192 (performance budgets)

## مدت پیشنهادی: ۷۰ دقیقه

## مبحث ۱ — Mobile-First Indexing

از March 2019، Google **mobile version** از صفحات را برای indexing و ranking استفاده می‌کند.

```
Desktop site: Full features, complex layout
Mobile site: Simplified, fast, touch-friendly
Google indexes: Mobile version (primary)
```

**نتیجه:** اگر mobile version ضعیف باشد، desktop version هم rank نمی‌شود.

## مبحث ۲ — Mobile-Friendly Requirements

| Requirement | Check | Fix |
|---|---|---|
| Viewport meta | `<meta name="viewport">` | Add to `<head>` |
| Responsive design | No horizontal scroll | Use %/vw units |
| Touch targets | ≥44x44px | Increase button/link size |
| Font size | ≥16px body | Increase base font |
| No Flash | Deprecated | Use HTML5 |
| No interstitials | No popup blocking | Remove intrusive popups |

## مبحث ۳ — Accessibility (WCAG 2.1)

Accessibility = ranking factor از 2021 — part of page experience signals.

**WCAG 2.1 Level AA** — standard for compliance:

| Principle | Criteria | Example |
|---|---|---|
| **Perceivable** | Text alternatives, captions | Alt text on images |
| **Operable** | Keyboard access, no traps | All functions keyboard-accessible |
| **Understandable** | Clear language, consistent nav | Form labels, error messages |
| **Robust** | Valid HTML, ARIA | Semantic HTML, ARIA roles |

## مبحث ۴ — Key Accessibility Checks

### Images

```html
<!-- Bad -->
<img src="photo.jpg">

<!-- Good -->
<img src="photo.jpg" alt="A person working on laptop">

<!-- Decorative -->
<img src="decoration.png" alt="">
```

### Forms

```html
<!-- Bad -->
<input type="text" placeholder="Name">

<!-- Good -->
<label for="name">Name</label>
<input type="text" id="name">

<!-- Or -->
<input type="text" aria-label="Name">
```

### Headings

```html
<!-- Bad: skipped levels -->
<h1>Title</h1>
<h3>Subtitle</h3>  <!-- h2 missing -->

<!-- Good: proper hierarchy -->
<h1>Title</h1>
<h2>Subtitle</h2>
<h3>Section</h3>
```

### Color Contrast

- Normal text: ≥4.5:1 contrast ratio
- Large text: ≥3:1 contrast ratio
- UI components: ≥3:1 contrast ratio

## مبحث ۵ — Tools

| Tool | Use |
|---|---|
| Lighthouse | Accessibility audit in Chrome |
| axe DevTools | Browser extension for detailed checks |
| WAVE | Web accessibility evaluation tool |
| NVDA/JAWS | Screen reader testing |
| Color Contrast Analyzer | Check contrast ratios |

## مبحث ۶ — کد

`src/mobile_a11y.py`:
- `MobileCheck` — mobile-friendliness check
- `AccessibilityIssue` — accessibility issue
- `MobileChecker` — viewport, touch targets, font size, horizontal scroll
- `AccessibilityChecker` — images alt, form labels, headings, contrast, keyboard
- `RankingFactors` — mobile-first indexing, accessibility info

`src/test_mobile_a11y.py` — ۱۰ تست.

## مبحث ۷ — چه چیزهایی خراب می‌شود

| مشکل | علت | راه‌حل |
|---|---|---|
| Not mobile-friendly | Missing viewport | Add meta viewport |
| Horizontal scroll | Fixed widths | Use responsive units |
| Small touch targets | Buttons too small | Min 44x44px |
| Missing alt text | Images without alt | Add descriptive alt |
| Form errors | No labels | Add labels/aria-label |
| Heading issues | Skipped levels | Proper h1-h6 hierarchy |
| Low contrast | Poor color choices | Meet 4.5:1 ratio |

## کد
- Mobile + accessibility checkers — ۱۰ تست پاس

## بهترین Practices
- [ ] Viewport meta tag
- [ ] Responsive design (mobile-first)
- [ ] Touch targets ≥44x44px
- [ ] Font size ≥16px
- [ ] All images have alt text
- [ ] Form inputs have labels
- [ ] Proper heading hierarchy
- [ ] Color contrast ≥4.5:1
- [ ] Keyboard navigation works
- [ ] Test with screen reader
- [ ] Lighthouse accessibility ≥90

## جمع‌بندی

Mobile-first indexing و accessibility ranking factors را آموختید — mobile requirements و WCAG checks.

**جلسهٔ بعدی:** session-194 — SEO Audit Report (پایان فاز ۱۱)

## لینک‌های مرتبط
- session-192 — performance budgets
- session-191 — Lighthouse audits
- session-177 — CWV overview
- session-194 — SEO audit report
