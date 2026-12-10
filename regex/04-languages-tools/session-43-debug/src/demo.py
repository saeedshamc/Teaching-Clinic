"""خروجی واقعی جلسهٔ ۴۳."""

from debug import compile_error, diagnose, linear_check, measure, risk_score, risky_check

print("=== جلسهٔ ۴۳: دیباگ regex ===")
print(f"compile_error('a+') → {compile_error(r'a+')!r}")
print(f"compile_error('a(') → {compile_error('a(')!r}")
print(f"compile_error('*a') → {compile_error('*a')!r}")
print("")

print("=== زمان روی ورودی بد ===")
for n in (16, 18, 20, 22):
    value = "a" * n + "b"
    risky = measure(lambda v=value: risky_check(v))
    linear = measure(lambda v=value: linear_check(v))
    print(f"n={n}  (a+)+ → {risky:.2f} ms   a+ → {linear:.3f} ms")

print("")
print("=== risk_score ===")
for pattern in (r"^a+$", r"^(a+)+$", "(a|ab)+", "^(.*)$"):
    print(f"{pattern:<12} → {risk_score(pattern)}")

print("")
print("=== diagnose ===")
print(diagnose(r"^(a+)+$"))
