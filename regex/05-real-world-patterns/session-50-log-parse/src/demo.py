"""نمایش جلسهٔ ۵۰."""

from log_parse import parse_nginx, parse_syslog, summarize

lines = [
    '127.0.0.1 - - [10/Oct/2024:13:55:36 +0330] "GET /index.html HTTP/1.1" 200 1043 "-" "Mozilla/5.0"',
    '10.0.0.5 - - [10/Oct/2024:13:55:36 +0330] "POST /api/login HTTP/1.1" 401 0 "-" "curl/8.0"',
    '10.0.0.6 - - [10/Oct/2024:13:56:01 +0330] "GET /boom HTTP/1.1" 500 12 "-" "curl/8.0"',
    "garbage line",
]

print("=== جلسهٔ ۵۰: پارس لاگ ===")
for line in lines:
    entry = parse_nginx(line)
    print(
        f"{entry['method']} {entry['status']} {entry['path']} bytes={entry['bytes']} agent={entry['agent'] or '-'}"
        if entry
        else "پارس نشد"
    )
print()
print(f"summarize → {summarize(lines)}")
print()
print("=== syslog ===")
print(parse_syslog("Oct 10 13:55:36 web1 nginx[1234]: ERROR upstream timeout"))
print(f"بدون pid → {parse_syslog('Oct 10 13:55:36 web1 cron: INFO job done')}")
print()
print("=== مقایسه با تابع آمادهٔ پایتون ===")
print('path با فاصله → ', parse_nginx('1.2.3.4 - - [x] "GET /a b HTTP/1.1" 200 5'))
print('status 999 → ', parse_nginx('1.2.3.4 - - [x] "GET / HTTP/1.1" 999 5'))
