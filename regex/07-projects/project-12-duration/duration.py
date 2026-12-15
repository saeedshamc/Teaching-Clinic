"""پروژهٔ ۱۲: پارس و قالب‌بندی بازهٔ زمانی."""

import re

UNIT_RE = re.compile(r"([0-9]+(?:\.[0-9]+)?)\s*(days?|d|hours?|hrs?|h|minutes?|mins?|m|seconds?|secs?|s)(?![A-Za-z])")
ISO_RE = re.compile(r"^p(?:([0-9]+)d)?(?:t(?:([0-9]+)h)?(?:([0-9]+)m)?(?:([0-9]+)s)?)?$")
CLOCK_RE = re.compile(r"^([0-9]+):([0-9]{1,2})(?::([0-9]{1,2}))?$")


def unit_multiplier(unit):
    if re.match(r"^(d|day|days)$", unit):
        return 86400
    if re.match(r"^(h|hr|hrs|hour|hours)$", unit):
        return 3600
    if re.match(r"^(m|min|mins|minute|minutes)$", unit):
        return 60
    return 1


def parse_duration(text):
    clean = str(text).strip().lower()
    if clean == "":
        return None

    iso = ISO_RE.match(clean)
    if iso and any(iso.groups()):
        return (
            int(iso.group(1) or 0) * 86400
            + int(iso.group(2) or 0) * 3600
            + int(iso.group(3) or 0) * 60
            + int(iso.group(4) or 0)
        )

    clock = CLOCK_RE.match(clean)
    if clock:
        if clock.group(3) is not None:
            if int(clock.group(2)) > 59 or int(clock.group(3)) > 59:
                return None
            return int(clock.group(1)) * 3600 + int(clock.group(2)) * 60 + int(clock.group(3))
        if int(clock.group(2)) > 59:
            return None
        return int(clock.group(1)) * 3600 + int(clock.group(2)) * 60

    total = 0.0
    count = 0
    rest = ""
    last = 0
    for match in UNIT_RE.finditer(clean):
        rest += clean[last:match.start()]
        last = match.end()
        total += float(match.group(1)) * unit_multiplier(match.group(2))
        count += 1
    rest += clean[last:]
    if count == 0 or re.sub(r"[\s,]+", "", rest) != "":
        return None
    return int(total) if total == int(total) else total


def format_duration(seconds):
    sign = "-" if seconds < 0 else ""
    rest = round(abs(seconds))
    parts = []
    for suffix, size in (("d", 86400), ("h", 3600), ("m", 60), ("s", 1)):
        value = rest // size
        if value > 0:
            parts.append(f"{value}{suffix}")
            rest -= value * size
    return sign + (" ".join(parts) if parts else "0s")


if __name__ == "__main__":
    samples = ["1h 30m", "1h30m", "2 days 4 hours", "90s", "1.5h", "1:30", "1:02:03", "PT1H30M", "P1DT2H", "5", "1:99"]
    for sample in samples:
        seconds = parse_duration(sample)
        print(f"{sample} \u2192 {seconds if seconds is not None else 'null'}")
    print("--- format ---")
    for value in [0, 45, 90, 5400, 90061, 3661]:
        print(f"{value} \u2192 {format_duration(value)}")
