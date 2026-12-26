# جلسهٔ ۱۸۸ — Site Migrations & Redirects

## اهداف یادگیری
- Site migration strategy
- 301 vs 302 vs 307 vs 308 redirects
- Redirect maps و chains
- SEO equity preservation
- Migration checklist
- Nginx/Next.js redirect configs

## پیش‌نیازها
- session-187 (multilingual SEO)
- session-169 (status codes & redirects)

## مدت پیشنهادی: ۷۰ دقیقه

## مبحث ۱ — چرا Migration مهم است

Site migration = domain change, URL structure change, یا platform change. اگر درست انجام نشود:
- **SEO equity از دست می‌رود** — rankings drop
- **Traffic از دست می‌رود** — broken links, 404s
- **User experience suffers** — broken bookmarks

## مبحث ۲ — Redirect Types

| Status | Name | Use Case | SEO Impact |
|---|---|---|---|
| **301** | Moved Permanently | Permanent migration | Transfers ~100% equity |
| **302** | Found (Temporary) | Temporary redirect | Does NOT transfer equity |
| **307** | Temporary Redirect | Temporary, preserve method | Does NOT transfer equity |
| **308** | Permanent Redirect | Permanent, preserve method | Transfers equity |

**Rule:** برای migration از 301 (یا 308) استفاده کنید — 302 equity منتقل نمی‌کند.

## مبحث ۳ — Redirect Chains

```
Bad:  /old → /intermediate → /final  (2 hops)
Good: /old → /final  (1 hop)
```

Redirect chains:
- Waste crawl budget
- Slow down users
- Dilute link equity
- May cause Google to ignore redirects

## مبحث ۴ — Migration Checklist

### Before Migration
- [ ] Crawl old site → export all URLs
- [ ] Create redirect map (old → new)
- [ ] Test redirects locally
- [ ] Update canonical tags
- [ ] Update sitemap
- [ ] Update internal links
- [ ] Update structured data

### During Migration
- [ ] Deploy redirects first
- [ ] Deploy new site
- [ ] Monitor 404s
- [ ] Monitor redirect chains

### After Migration
- [ ] Update Google Search Console
- [ ] Submit new sitemap
- [ ] Update Google Analytics/GTM
- [ ] Update social profiles
- [ ] Monitor rankings for 4-8 weeks
- [ ] Keep old redirects for 1+ year

## مبحث ۵ — Redirect Config Examples

### Nginx

```nginx
# Domain migration
server {
    listen 80;
    server_name old.com;
    return 301 https://new.com$request_uri;
}

# Individual redirects
rewrite ^/old-page$ /new-page permanent;
rewrite ^/old-blog/(.*)$ /blog/$1 permanent;
```

### Next.js

```javascript
// next.config.js
module.exports = {
  async redirects() {
    return [
      { source: '/old-page', destination: '/new-page', permanent: true },
      { source: '/old-blog/:slug', destination: '/blog/:slug', permanent: true },
    ];
  },
};
```

## مبحث ۶ — کد

`src/migration.py`:
- `RedirectRule` — single redirect
- `MigrationPlan` — complete migration plan
- `MigrationChecker` — check chains, loops, status codes
- `URLMapper` — map old URLs to new

`src/test_migration.py` — ۱۰ تست.

## مبحث ۷ — چه چیزهایی خراب می‌شود

| مشکل | علت | راه‌حل |
|---|---|---|
| Rankings drop | 302 instead of 301 | Use 301 for permanent |
| Redirect chains | A→B→C | Point directly to final |
| Redirect loops | A→B→A | Remove loops |
| 404 errors | Missing redirects | Crawl + map all URLs |
| Lost equity | Redirects removed too soon | Keep for 1+ year |

## کد
- Migration planner + redirect checker — ۱۰ تست پاس

## بهترین Practices
- [ ] 301 برای permanent migrations
- [ ] No redirect chains (direct to final)
- [ ] Crawl all URLs before migration
- [ ] Update canonical + sitemap
- [ ] Monitor GSC for 404s
- [ ] Keep redirects for 1+ year
- [ ] Update GSC property
- [ ] Test redirects before launch

## جمع‌بندی

Site migration و redirect strategy را آموختید — 301 redirects، redirect maps، و SEO equity preservation.

**جلسهٔ بعدی:** session-189 — Log File Analysis

## لینک‌های مرتبط
- session-169 — status codes & redirects
- session-168 — canonical tags
- session-194 — SEO audit report
