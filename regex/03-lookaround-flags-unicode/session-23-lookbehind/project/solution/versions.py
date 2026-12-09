"""استخراج نسخه‌ها با lookbehind."""

import re

SEMVER = re.compile(r"\d+\.\d+\.\d+")
AT_SEMVER = re.compile(r"(?<=@)\d+\.\d+\.\d+")
V_SEMVER = re.compile(r"(?<=v)\d+\.\d+\.\d+")


def extract_versions(text):
    return SEMVER.findall(str(text or ""))


def scoped_version(text):
    found = AT_SEMVER.findall(str(text or ""))
    return found[-1] if found else None


def by_prefix(text, prefix):
    pattern = V_SEMVER if prefix == "v" else AT_SEMVER
    return pattern.findall(str(text or ""))


def compare_versions(a, b):
    left = [int(part) for part in a.split(".")]
    right = [int(part) for part in b.split(".")]
    for i in range(3):
        if left[i] != right[i]:
            return left[i] - right[i]
    return 0


def latest_version(versions):
    import functools

    valid = [v for v in (versions or []) if re.fullmatch(r"\d+\.\d+\.\d+", v)]
    if not valid:
        return None
    return sorted(valid, key=functools.cmp_to_key(compare_versions))[-1]


def bump_patch(version):
    value = str(version or "")
    if not re.fullmatch(r"\d+\.\d+\.\d+", value):
        return None
    major, minor, patch = (int(part) for part in value.split("."))
    return f"{major}.{minor}.{patch + 1}"
