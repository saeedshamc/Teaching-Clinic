"""نمایش جلسهٔ ۵۸."""

from logtool import parse_log, report, summarize, to_csv

LOG = "\n".join(
    [
        '10.0.0.1 - - [10/Oct/2024:13:55:36 +0330] "GET /a HTTP/1.1" 200 100 "-" "curl/8"',
        '10.0.0.1 - - [10/Oct/2024:13:56:00 +0330] "GET /a HTTP/1.1" 200 50 "-" "curl/8"',
        '10.0.0.2 - - [10/Oct/2024:13:57:00 +0330] "POST /b HTTP/1.1" 404 10 "-" "curl/8"',
        '10.0.0.3 - - [10/Oct/2024:13:58:00 +0330] "GET /c HTTP/1.1" 500 20 "-" "curl/8"',
        '10.0.0.4 - - [10/Oct/2024:13:58:30 +0330] "GET /d HTTP/1.1" 200 999999 "-" "bot"',
        "Oct 10 13:59:00 web1 nginx[12]: ERROR upstream timeout",
        "Oct 10 14:00:00 web1 cron: INFO job done",
        "garbage line",
    ]
)

result = parse_log(LOG)
print(report(result))
print()
print(f"خطاها → {result['errors']}")
print()
print("=== خلاصه ===")
print(summarize(result["entries"]))
print()
print("=== CSV ===")
print("\n".join(to_csv(result["entries"]).split("\n")[:3]))
