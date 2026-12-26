# جلسهٔ ۱۷۱ — Site Architecture & Internal Linking

## اهداف یادگیری
- Site architecture و silo structures
- Internal linking best practices
- Orphan pages و dead ends
- Crawl depth و link equity
- Anchor text optimization
- Hub and spoke model

## پیش‌نیازها
- session-165 (SEO intro)، 168 (canonical)

## مدت پیشنهادی: ۷۰ دقیقه

## مبحث ۱ — Site Architecture Types

```
Flat: Homepage → All pages (shallow but overwhelming)
Hierarchical: Homepage → Categories → Pages (standard)
Silo: Homepage → Topic A → Subtopic A1 → Pages (topical authority)
Hub & Spoke: Hub page → Multiple spoke pages (content clusters)
```

**Best for SEO:** Hierarchical + topical silos.

## مبحث ۲ — Internal Linking Rules

| Rule | Why |
|---|---|
| ۳+ clicks max | Google crawls deeper less |
| Descriptive anchor | Signals relevance |
| Link to important pages | Distributes equity |
| Contextual links | Higher value than nav |
| No orphan pages | All pages need inlinks |
| Breadcrumb navigation | Shows hierarchy |

## مبحث ۳ — Problems

| Problem | Impact | Fix |
|---|---|---|
| Orphan pages | Not discovered | Add internal links |
| Deep pages (>3 clicks) | Low crawl priority | Flatten structure |
| Dead ends | No onward links | Add related content links |
| Generic anchors | Weak signals | Descriptive anchor text |
| Link farms | Manipulation penalty | Natural linking |

## مبحث ۴ — کد

`src/architecture.py`:
- `HTMLLinkExtractor` — extract links + anchor text
- `SiteCrawler` — crawl site → build graph
- `ArchitectureAnalyzer` — depth, orphans, dead ends
- `InternalLinkAnalyzer` — broken links, anchor issues, equity
- `SiteStructureRecommender` — recommendations

`src/test_architecture.py` — ۸ تست.

## مبحث ۵ — Hub & Spoke Model

```
         [Hub: Digital Marketing]
        /    |    |    \
   [SEO] [PPC] [Social] [Email]
    |      |      |       |
  [Posts] [Posts] [Posts] [Posts]
```

**Benefits:**
- Topical authority concentration
- Clear site structure
- Better internal linking
- Improved crawl efficiency

## مبحث ۶ — Common Mistakes

| Mistake | Fix |
|---|---|
| Pages >3 clicks deep | Add category shortcuts |
| Orphan blog posts | Link from related content |
| "Click here" anchors | Descriptive text |
| No breadcrumbs | Add breadcrumb nav + schema |
| Excessive footer links | Prioritize important pages |

## کد
- Site graph + architecture analysis + link recommendations — ۸ تست پاس

## چه چیزهایی خراب می‌شود
| مشکل | علت | راه‌حل |
|---|---|---|
| Pages not indexed | Orphan/no links | Add internal links |
| Low crawl rate | Deep structure | Flatten + hubs |
| Weak relevance | Generic anchors | Descriptive anchors |
| Equity dilution | Too many links | Prioritize important |

## بهترین Practices
- [ ] Max 3 clicks to any page
- [ ] Descriptive anchor text
- [ ] Hub pages for topics
- [ ] Breadcrumb navigation
- [ ] No orphan pages
- [ ] Contextual internal links
- [ ] Regular link audit
- [ ] Monitor inlink distribution

## جمع‌بندی

Site architecture و internal linking را آموختید — ساختار سایت برای crawl و link equity.

**جلسهٔ بعدی:** session-172 — On-Page SEO Elements

## لینک‌های مرتبط
- session-165 — on-page basics
- session-168 — canonical tags
- session-176 — BreadcrumbList schema
- session-191 — internal linking deep dive
