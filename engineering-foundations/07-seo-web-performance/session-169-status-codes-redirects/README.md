# جلسهٔ ۱۶۹ — Status Codes & Redirects

## اهداف یادگیری
- HTTP status codes و SEO impact
- Redirect types (301, 302, 307, 308)
- Redirect chains و loops
- Meta refresh redirects
- Redirect validation
- Redirect strategy

## پیش‌نیازها
- HTTP basics، session-165 (SEO intro)

## مدت پیشنهادی: ۶۰ دقیقه

## مبحث ۱ — Status Codes مهم برای SEO

| Code | Name | SEO Impact | Indexable? |
|---|---|---|---|
| 200 | OK | ✅ Good | Yes |
| 301 | Moved Permanently | ✅ Good | Redirect |
| 302 | Found | ⚠️ Warning | Temporary |
| 307 | Temporary Redirect | ⚠️ Warning | Temporary |
| 308 | Permanent Redirect | ✅ Good | Permanent |
| 404 | Not Found | ❌ Bad | No |
| 410 | Gone | ❌ Bad | No (permanent) |
| 500 | Server Error | ❌ Bad | No |
| 503 | Service Unavailable | ⚠️ Neutral | Temporary |

## مبحث ۲ — Redirect Types

```
301: Permanent — best for SEO, passes link equity
302: Temporary — may not pass equity, use for short-term
307: Temporary — preserves HTTP method (POST stays POST)
308: Permanent — preserves method + permanent
303: See Other — redirect after POST (PRG pattern)
```

**Rule:** برای permanent moves همیشه 301 یا 308 استفاده کنید.

## مبحث ۳ — Redirect Problems

| Problem | Impact | Fix |
|---|---|---|
| Redirect chain (A→B→C) | Link equity dilution | Direct redirect A→C |
| Redirect loop | Crawl trap | Fix loop |
| Too many hops (>3) | Slow + equity loss | Flatten chain |
| 302 for permanent | May not pass equity | Use 301 |
| Meta refresh | Not a real redirect | Use HTTP 301 |
| Redirect to 404 | Broken link equity | Fix destination |

## مبحث ۴ — کد

`src/redirects.py`:
- `StatusCodeAnalyzer` — SEO impact analysis
- `RedirectValidator` — validate maps and chains
- `RedirectChainBuilder` — build/follow chains
- `MetaRedirect` — extract/check meta refresh
- `RedirectStrategy` — recommendations

`src/test_redirects.py` — ۸ تست.

## مبحث ۵ — Nginx Redirect Examples

```nginx
# Permanent redirect
location /old-page { return 301 /new-page; }

# Redirect with query preservation
location /old { return 301 /new$request_uri; }

# HTTP to HTTPS
server {
    listen 80;
    return 301 https://$host$request_uri;
}

# WWW to non-WWW
if ($host = www.example.com) {
    return 301 https://example.com$request_uri;
}
```

## مبحث ۶ — Common Mistakes

| Mistake | Fix |
|---|---|
| 302 for permanent move | Use 301 |
| Redirect chains | Flatten to direct |
| Meta refresh | Use HTTP redirect |
| Redirect to homepage | Redirect to closest matching page |
| Redirect loops | Fix circular redirects |
| No redirect for moved content | Add 301 for all old URLs |

## کد
- Status analysis + redirect validation + chain builder — ۸ تست پاس

## چه چیزهایی خراب می‌شود
| مشکل | علت | راه‌حل |
|---|---|---|
| Lost rankings | 302 instead of 301 | Use 301 for permanent |
| Crawl waste | Long chains | Direct redirects |
| Broken links | Redirect to 404 | Fix destinations |
| Loop trap | Circular redirects | Fix loop |

## بهترین Practices
- [ ] 301 برای permanent moves
- [ ] Direct redirects (no chains)
- [ ] HTTP→HTTPS redirect
- [ ] WWW/non-WWW consistency
- [ ] Redirect old URLs after migration
- [ ] Test redirect chains
- [ ] Monitor for redirect loops
- [ ] Keep redirect map updated

## جمع‌بندی

Status codes و redirects را آموختید — SEO-critical برای site structure و link equity.

**جلسهٔ بعدی:** session-170 — Pagination & Faceted Navigation

## لینک‌های مرتبط
- session-168 — canonical tags
- session-188 — site migrations & redirect maps
- session-91 — HTTP methods (API module)
