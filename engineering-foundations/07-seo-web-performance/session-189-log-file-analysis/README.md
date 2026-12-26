# جلسهٔ ۱۸۹ — Log File Analysis

## اهداف یادگیری
- Server log formats (Apache/Nginx combined, JSON)
- Bot crawl pattern analysis
- Error analysis (404, 5xx)
- Redirect analysis
- Response time analysis
- SEO insights از logs

## پیش‌نیازها
- session-188 (site migrations)

## مدت پیشنهادی: ۷۰ دقیقه

## مبحث ۱ — چرا Log Analysis مهم است

Google Search Console دادهٔ محدودی می‌دهد. **Server logs** حقیقت کامل را نشان می‌دهند:

```
GSC: "Googlebot crawled X pages"
Logs: "Googlebot crawled these EXACT pages, at these times, got these status codes"
```

## مبحث ۲ — Log Formats

### Apache/Nginx Combined

```
192.168.1.1 - - [10/Oct/2024:13:55:36 +0000] "GET /page HTTP/1.1" 200 1234 "https://google.com" "Mozilla/5.0 (compatible; Googlebot/2.1)"
```

Fields: IP, timestamp, method, path, status, size, referer, user-agent

### JSON Logs

```json
{"remote_addr":"10.0.0.1","time":"2024-10-10T13:55:36Z","method":"GET","uri":"/test","status":200,"bytes_sent":500,"http_user_agent":"Googlebot"}
```

## مبحث ۳ — Bot Detection

```python
BOT_PATTERNS = [
    "googlebot", "bingbot", "slurp", "duckduckbot",
    "baiduspider", "yandexbot", "facebookexternalhit",
    "twitterbot", "linkedinbot", "whatsapp"
]

def is_bot(user_agent):
    ua_lower = user_agent.lower()
    return any(bot in ua_lower for bot in BOT_PATTERNS)
```

## مبحث ۴ — Crawl Pattern Analysis

```
Total requests: 100,000
Bot requests: 30,000 (30%)
Googlebot: 15,000
Bingbot: 8,000
Other bots: 7,000
```

**Key metrics:**
- Bot percentage of total traffic
- Top crawled paths
- Status codes for bot requests
- Crawl frequency per page

## مبحث ۵ — Error Analysis

### 404 Analysis

```
404 count: 1,234
Top 404 paths:
  /old-blog-post-1 (45 hits)
  /missing-image.jpg (32 hits)
  /deleted-page (28 hits)
```

**Action:** Fix broken links یا add redirects.

### 5xx Analysis

```
500 count: 23
Top 5xx paths:
  /api/search (15 hits)
  /checkout (8 hits)
```

**Action:** Fix server errors immediately.

## مبحث ۶ — Response Time Analysis

```
Response times (seconds):
  p50: 0.15
  p95: 0.85
  p99: 2.30
  max: 15.20
```

Slow responses → poor UX + crawl budget waste.

## مبحث ۷ — کد

`src/log_analyzer.py`:
- `LogEntry` — log entry with bot/error detection
- `LogParser` — parse combined and JSON formats
- `LogAnalyzer` — crawl patterns, errors, redirects, response times, traffic sources, issues

`src/test_log_analyzer.py` — ۹ تست.

## مبحث ۸ — چه چیزهایی خراب می‌شود

| مشکل | علت | راه‌حل |
|---|---|---|
| Bots hitting 404s | Broken links | Fix links یا add redirects |
| High redirect rate | Too many redirects | Reduce chains |
| Slow bot responses | Server overload | Optimize for crawlers |
| Missing log data | Logs not enabled | Enable access logs |
| Wrong bot detection | UA pattern miss | Update bot patterns |

## کد
- Log parser + SEO analyzer — ۹ تست پاس

## بهترین Practices
- [ ] Enable access logs on server
- [ ] Parse logs weekly for SEO insights
- [ ] Monitor bot crawl patterns
- [ ] Fix 404s that bots hit
- [ ] Reduce redirect chains
- [ ] Monitor response times for bots
- [ ] Compare log data با GSC data
- [ ] Use logs for crawl budget optimization

## جمع‌بندی

Server log analysis برای SEO را آموختید — bot patterns، error analysis، و crawl insights.

**جلسهٔ بعدی:** session-190 — Search Console & Analytics

## لینک‌های مرتبط
- session-188 — site migrations
- session-190 — Search Console
- session-191 — Lighthouse & WebPageTest
- session-194 — SEO audit report
