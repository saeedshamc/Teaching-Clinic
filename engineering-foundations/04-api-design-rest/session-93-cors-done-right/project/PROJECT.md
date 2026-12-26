# پروژه: CORS Manager

## spec
یک CORS manager بسازید:
- `is_origin_allowed(origin)` → bool
- `add_cors_headers(resp, origin)` → proper headers
- `handle_preflight(request)` → OPTIONS response
- `cors_config` → allowed origins, methods, headers
- test برای edge cases
هر دو زبان + تست.
