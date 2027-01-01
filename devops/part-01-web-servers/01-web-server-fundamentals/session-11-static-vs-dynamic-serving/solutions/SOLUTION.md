# راه‌حل تمرین‌های جلسهٔ ۱۰

## ۱. SAPI
`fpm-fcgi` — FastCGI از طریق FPM. CGI قدیمی process per request بود؛ FPM process pool نگه می‌دارد.

## ۲. socket vs TCP
Unix socket latency کمتر، overhead کمتر، و قابل کنترل با filesystem permissions — در production ترجیح دارد.

## ۳. WSGI
```python
from wsgiref.simple_server import make_server
def app(environ, start_response):
    start_response('200 OK', [('Content-Type','text/plain')])
    return [b'hello']
make_server('127.0.0.1', 8000, app).serve_forever()
```

## ۴. params
حداقل: `SCRIPT_FILENAME` (الزامی)، `REQUEST_METHOD`، `CONTENT_TYPE`، `CONTENT_LENGTH`، `QUERY_STRING`، `REQUEST_URI`، `DOCUMENT_ROOT`، `SERVER_PROTOCOL`، `GATEWAY_INTERFACE`، `SERVER_SOFTWARE`، `REMOTE_ADDR`.

## ۵. FPM pool
وقتی `max_children` پر شود، requestها queue می‌شوند تا timeout → 502/504. با `pm.status_path` وضعیت را ببینید.
