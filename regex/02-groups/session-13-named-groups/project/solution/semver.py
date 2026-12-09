"""پارسر و مقایسه‌گر نسخهٔ معنایی با گروه‌های نام‌دار."""

import json
import re
from functools import cmp_to_key

SEMVER = re.compile(
    r"^v(?P<major>\d+)\.(?P<minor>\d+)\.(?P<patch>\d+)(?:-(?P<prerelease>[0-9A-Za-z.-]+))?$"
)


def parse_version(value):
    m = SEMVER.search(str(value).strip() if value is not None else "")
    if m is None:
        return None
    groups = m.groupdict()
    return {
        "major": int(groups["major"]),
        "minor": int(groups["minor"]),
        "patch": int(groups["patch"]),
        "prerelease": groups["prerelease"],
    }


def compare(a, b):
    left = parse_version(a)
    right = parse_version(b)
    if left is None or right is None:
        raise ValueError(f"نسخهٔ نامعتبر: {a if left is None else b}")

    for field in ("major", "minor", "patch"):
        if left[field] != right[field]:
            return -1 if left[field] < right[field] else 1

    if left["prerelease"] == right["prerelease"]:
        return 0
    if left["prerelease"] is None:
        return 1  # نسخهٔ نهایی بزرگ‌تر است
    if right["prerelease"] is None:
        return -1
    return -1 if left["prerelease"] < right["prerelease"] else 1


def sort_versions(items):
    valid = []
    invalid = []
    for item in items:
        if parse_version(item) is None:
            invalid.append(item)
        else:
            valid.append(item)

    valid.sort(key=cmp_to_key(compare))
    return {"ok": not invalid, "sorted": valid, "invalid": invalid}


if __name__ == "__main__":
    print("=== تجزیهٔ نسخه ===")
    for text in ["v1.2.3", "v1.2.3-beta.4", "1.2.3"]:
        version = parse_version(text)
        shown = "null" if version is None else json.dumps(version, separators=(",", ":"))
        print(f"{json.dumps(text)} → {shown}")

    print("=== مقایسه ===")
    for a, b in [
        ("v1.2.3", "v1.10.0"),
        ("v2.0.0", "v2.0.0"),
        ("v1.2.3-beta.4", "v1.2.3"),
    ]:
        print(f"{a} در برابر {b} → {compare(a, b)}")

    print("=== مرتب‌سازی ===")
    items = ["v1.10.0", "v1.2.3", "v1.2.3-beta.4", "bad"]
    report = sort_versions(items)
    print(
        f"{json.dumps(items)} → {json.dumps(report['sorted'])}"
        f" | نامعتبر: {len(report['invalid'])}"
    )
