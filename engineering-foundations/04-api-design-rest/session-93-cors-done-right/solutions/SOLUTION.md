# راه‌حل‌ها — جلسهٔ ۹۳

۱. allowed origin → ACAO header.
۲. disallowed → no ACAO.
۳. OPTIONS → proper headers.
۴. credentials: ACAO specific + Allow-Credentials: true.
۵. regex validation برای dynamic origins.
۶. wildcard subdomain: parse origin، check domain suffix.
