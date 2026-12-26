# پروژه: Caching Layer

## spec
یک caching layer بسازید:
- `cacheable_endpoint(data, ttl)` → ETag + Cache-Control
- `validate_etag(request, data)` → 304 یا 200
- `content_negotiation(request)` → JSON/XML/HTML
- `cache_headers(ttl, private)` → proper headers
هر دو زبان + تست.
