"""Lint advanced nginx features: rate limits, cache, gzip, upstream."""
import re, sys

def lint(path):
    text = open(path).read()
    issues = []
    if 'upstream' in text and 'keepalive' not in text:
        issues.append('upstream without keepalive — connection churn')
    if 'proxy_pass' in text and 'limit_req' not in text:
        issues.append('no rate limiting on proxied endpoints')
    if 'proxy_cache' in text and 'proxy_cache_valid' not in text:
        issues.append('proxy_cache without cache_valid — defaults may be wrong')
    if 'gzip on' in text and 'gzip_types' not in text:
        issues.append('gzip on but no gzip_types — only text/html compressed')
    if re.search(r'least_conn|ip_hash|round.robin', text) and 'upstream' not in text:
        issues.append('LB method without upstream block')
    if 'http2' in text and 'ssl' not in text:
        issues.append('http2 without ssl — should be https')
    return issues

if __name__ == '__main__':
    for i in lint(sys.argv[1]):
        print('WARN:', i)
    print('lint done')
