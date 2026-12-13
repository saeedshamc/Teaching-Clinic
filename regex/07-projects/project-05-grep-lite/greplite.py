"""پروژهٔ ۰۵: ابزار جست‌وجو با شمارهٔ خط، نفی و context."""

import re

SPECIAL = re.compile(r"([.*+?^${}()|\[\]\\])")


def make_pattern(pattern, ignore_case=False, fixed=False):
    if isinstance(pattern, re.Pattern):
        return pattern
    flags = re.I if ignore_case else 0
    if fixed:
        return re.compile(SPECIAL.sub(r"\\\1", str(pattern)), flags)
    try:
        return re.compile(str(pattern), flags)
    except re.error as err:
        raise SyntaxError(f"bad pattern: {err}") from err


def plan(lines, pattern, invert=False):
    return [i for i, line in enumerate(lines) if (pattern.search(line) is not None) != invert]


def expand(hits, before, after, total):
    ranges = []
    for index in hits:
        start = max(0, index - before)
        end = min(total - 1, index + after)
        if ranges and start <= ranges[-1]["end"] + 1:
            ranges[-1]["end"] = max(ranges[-1]["end"], end)
        else:
            ranges.append({"start": start, "end": end})
    return ranges


def grep(text, pattern, ignore_case=False, fixed=False, invert=False, numbers=False, count=False, before=0, after=0):
    compiled = make_pattern(pattern, ignore_case=ignore_case, fixed=fixed)
    lines = str(text).splitlines()
    hits = plan(lines, compiled, invert)

    out = []
    if count:
        return str(len(hits))
    if before == 0 and after == 0:
        for index in hits:
            out.append(f"{index + 1}:{lines[index]}" if numbers else lines[index])
        return "\n".join(out)

    for position, rng in enumerate(expand(hits, before, after, len(lines))):
        if position > 0:
            out.append("--")
        for i in range(rng["start"], rng["end"] + 1):
            is_hit = (compiled.search(lines[i]) is not None) != invert
            if numbers:
                out.append(f"{i + 1}{':' if is_hit else '-'}{lines[i]}")
            else:
                out.append(lines[i] if is_hit else f"-{lines[i]}")
    return "\n".join(out)


if __name__ == "__main__":
    text = "\n".join(
        [
            "2024-05-01 level=info started",
            "2024-05-01 level=warn slow request 1200ms",
            "2024-05-01 level=error db timeout",
            "2024-05-01 level=info cached",
            "2024-05-01 level=error cache miss",
        ]
    )
    print("--- matches ---")
    print(grep(text, "error", numbers=True))
    print("--- count ---")
    print(grep(text, "level=info", count=True))
    print("--- inverted ---")
    print(grep(text, "level=info", invert=True, numbers=True))
    print("--- context ---")
    print(grep(text, "timeout", numbers=True, before=1, after=1))
    try:
        grep(text, "([")
    except SyntaxError as err:
        print(f"error → {err}")
