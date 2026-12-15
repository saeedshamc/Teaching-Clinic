"""پروژهٔ ۱۸: لاگ امن: پنهان‌سازی مقدار کلیدهای حساس و توکن Bearer."""

import re

KEYS = "password|passwd|pwd|secret|token|api_key|apikey|authorization|cookie|session"

QUOTED_RE = re.compile(
    rf"(['\"]?)({KEYS})(\1\s*[:=]\s*)(['\"])([^'\"]*)(['\"])",
    re.I,
)
UNQUOTED_RE = re.compile(
    rf"\b({KEYS})(\s*[:=]\s*)((?:(?:Bearer|Basic)\s+)?[^\s,;&\"']+)",
    re.I,
)
BEARER_RE = re.compile(r"\b(Bearer|Basic)\s+[A-Za-z0-9._~+/=-]+", re.I)


def mask_log(text):
    def quoted_repl(match):
        q1, key, sep, open_quote = match.group(1), match.group(2), match.group(3), match.group(4)
        close_quote = match.group(6)
        return f"{q1}{key}{sep}{open_quote}***{close_quote}"

    def unquoted_repl(match):
        return f"{match.group(1)}{match.group(2)}***"

    out = QUOTED_RE.sub(quoted_repl, str(text))
    out = UNQUOTED_RE.sub(unquoted_repl, out)
    out = BEARER_RE.sub(lambda m: f"{m.group(1)} ***", out)
    return out


def count_masked(text):
    return mask_log(str(text)).count("***")


if __name__ == "__main__":
    lines = [
        "2024-05-01 level=info user=ali password=s3cr3t ok",
        "2024-05-01 level=debug token: abc.def.ghi user=bob",
        '{"user":"ali","password":"p@ss","api_key":"K-123"}',
        "Authorization: Bearer eyJhbGciOi.payload.sig",
        "session='xyz789'; user=carol",
        "call Bearer abc123 without key",
        "no secrets in this line",
    ]
    for line in lines:
        print(f"{line}  \u2192  {mask_log(line)}")
    print(f"masked total \u2192 {sum(count_masked(line) for line in lines)}")
