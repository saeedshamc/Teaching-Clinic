"""پروژهٔ ۱۹: بازرس الگوی regex: خطای ساخت، کمین backtracking و خطرهای رایج."""

import re

NESTED_QUANTIFIER = re.compile(r"\([^()]*[+*][^()]*\)\s*[+*{]")
VALID_BRACE = re.compile(r"^\{[0-9]+(?:,[0-9]*)?\}")


def scan_classes(source):
    reports = []
    i = 0
    while i < len(source):
        ch = source[i]
        if ch == "\\":
            i += 2
            continue
        if ch == "[":
            j = i + 1
            if j < len(source) and source[j] == "^":
                j += 1
            if j < len(source) and source[j] == "]":
                j += 1
            start = j
            seen = set()
            while j < len(source) and source[j] != "]":
                if source[j] == "\\":
                    j += 2
                    continue
                literal = source[j]
                prev_ch = source[j - 1] if j > 0 else ""
                next_ch = source[j + 1] if j + 1 < len(source) else ""
                if literal != "-" and prev_ch != "-" and next_ch != "-":
                    if literal in seen:
                        reports.append(
                            {"rule": "duplicate-class-char", "message": f'duplicate character "{literal}" in character class'}
                        )
                    else:
                        seen.add(literal)
                j += 1
            i = j + 1
            continue
        if ch == ".":
            reports.append({"rule": "dot-any", "message": "dot matches any character; use \\. for a literal dot"})
            i += 1
            continue
        if ch == "{":
            if not VALID_BRACE.match(source[i:]):
                reports.append({"rule": "bad-brace", "message": "brace is not a valid quantifier; escape it as \\{"})
            i += 1
            continue
        i += 1
    return reports


def lint_pattern(pattern, flags=0):
    source = str(pattern)
    try:
        re.compile(source, flags)
    except re.error as err:
        return [{"rule": "syntax", "message": f"invalid regex: {err}"}]

    issues = []
    if NESTED_QUANTIFIER.search(source):
        issues.append(
            {"rule": "nested-quantifier", "message": "nested quantifier can cause catastrophic backtracking"}
        )
    if not source.startswith("^"):
        issues.append({"rule": "unanchored", "message": "pattern has no start anchor ^"})
    issues.extend(scan_classes(source))
    return issues


if __name__ == "__main__":
    patterns = [
        r"^[a-z]+$",
        r"^([a-z]+)+$",
        r"\d+\.\d+",
        r"^[a-z0-9\.]+.js$",
        r"^[a-z0-9\.]+\{2\}$",
        r"^[a-z]{2,4}{x$",
        "([a-z",
    ]
    for pattern in patterns:
        issues = lint_pattern(pattern)
        print(f"{pattern!r} \u2192 {len(issues)} issue(s)")
        for issue in issues:
            print(f"  {issue['rule']}: {issue['message']}")
