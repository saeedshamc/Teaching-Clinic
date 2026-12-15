"""پروژهٔ ۲۰: سنجش هزینهٔ الگو: زمان هر اجرا، مقایسه و رشد با اندازهٔ ورودی."""

import re
import time


def round3(value):
    return round(value, 3)


def compile_pattern(pattern):
    if isinstance(pattern, re.Pattern):
        return pattern
    try:
        return re.compile(str(pattern))
    except re.error as err:
        raise SyntaxError(f"bad pattern: {err}") from err


def benchmark(pattern, text, iterations=1000, flags=""):
    if not isinstance(iterations, int) or iterations < 1:
        raise ValueError("iterations must be a positive integer")
    compiled = compile_pattern(pattern)
    if flags:
        compiled = re.compile(compiled.pattern, re.I)
    source = str(text)
    match_count = len(compiled.findall(source))

    start = time.perf_counter()
    for _ in range(iterations):
        compiled.search(source)
    elapsed_ms = (time.perf_counter() - start) * 1000

    return {
        "pattern": compiled.pattern,
        "flags": "i" if compiled.flags & re.I else "",
        "iterations": iterations,
        "matchCount": match_count,
        "totalMs": round3(elapsed_ms),
        "usPerCall": round3(elapsed_ms * 1000 / iterations),
    }


def compare(patterns, text, iterations=1000, flags=""):
    results = [benchmark(pattern, text, iterations=iterations, flags=flags) for pattern in patterns]
    return sorted(results, key=lambda item: item["usPerCall"])


def scaling(pattern, make_text, sizes, iterations=1000):
    entries = []
    for size in sizes:
        result = benchmark(pattern, make_text(size), iterations=iterations)
        entries.append({"size": size, "usPerCall": result["usPerCall"], "matchCount": result["matchCount"]})
    return entries


if __name__ == "__main__":
    text = "\n".join(f"line {i}: error code {100 + i} at 12:3{i % 10}" for i in range(20))

    print("--- benchmark ---")
    patterns = ["error", "^line [0-9]+", "[0-9]{3}", "(warning|error) code"]
    for result in compare(patterns, text, iterations=20000):
        print(f"{result['pattern']} \u2192 matches={result['matchCount']} us/call={result['usPerCall']}")

    print("--- scaling ---")
    for entry in scaling("a+b", lambda size: "a" * size + "b", [100, 1000, 10000], iterations=2000):
        print(f"size={entry['size']} us/call={entry['usPerCall']}")

    print("--- ignore case ---")
    lower = benchmark("ERROR", text, iterations=100)
    upper = benchmark("ERROR", text, iterations=100, flags="i")
    print(f"no flag matches={lower['matchCount']}, i flag matches={upper['matchCount']}")
