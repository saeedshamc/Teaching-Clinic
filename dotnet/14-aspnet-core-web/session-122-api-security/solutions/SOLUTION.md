# پاسخ تمرین‌های جلسه ۱۲۲

1. HTTPS, auth, validation, rate limiting, headers, logging
2. HTTP response headers برای security — X-Frame-Options, CSP, etc.
3. Limit requests per time window — prevent abuse/DDoS
4. `SecurityHeadersMiddleware` با `Response.Headers["..."] = "..."`
5. `IApiKeyValidator` + `[FromHeader(Name = "X-API-Key")]`
6. `ConcurrentDictionary<string, DateTime>` + `IsRevoked()` check
