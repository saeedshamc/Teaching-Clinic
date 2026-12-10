"""خروجی واقعی جلسهٔ ۴۲."""

from explain import SUPPORT_PROBES, explain, python_support_table, summary

patterns = [r"^\d+$", r"(?P<w>[a-z]+)", "a++", "a|."]
print("=== جلسهٔ ۴۲: خواندن الگو ===")
for pattern in patterns:
    print(f"الگو: {pattern}")
    for token in explain(pattern):
        print(f"    {token['type']:<10} {token['value']}")
    info = summary(pattern)
    print(f"    جمع: {info['tokens']} توکن، {info['counts']}")
    print("")

print("=== پشتیبانی پایتون ===")
for name, ok in python_support_table().items():
    print(f"{name:<16} {ok}")
