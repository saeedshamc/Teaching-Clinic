"""نمایش جلسهٔ ۵۴."""

from catastrophic import CASES, curve, measure, risk

print("=== جلسهٔ ۵۴: backtracking فاجعه‌بار ===")
sizes = [16, 20, 22, 24, 26]
for name in ["nested", "alternation", "safeNested"]:
    points = curve(CASES[name], lambda n: "a" * n + "b", sizes)
    joined = " ".join(f"n={p['size']}:{p['ms']}ms" for p in points)
    print(f"{name:12} {joined}")
print()
print("=== همان کار با نسخهٔ امن ===")
spaces = "a " * 10 + "!"
print(f"{CASES['spaces'].pattern} → {measure(CASES['spaces'], spaces):.3f}ms")
print(f"{CASES['safeSpaces'].pattern} → {measure(CASES['safeSpaces'], spaces):.3f}ms")
print()
print("=== تحلیل ایستا ===")
for source in ["^(a+)+$", "^(a|aa)+$", "a.*b.*c", "^a+$", "^(?:\\w+\\s?)+$"]:
    result = risk(source)
    print(f"{source:20} risky={result['risky']!s:5} {result['reasons']}")
