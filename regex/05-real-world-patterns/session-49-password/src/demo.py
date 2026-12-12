"""نمایش جلسهٔ ۴۹."""

import re

from password import has_repeats, is_strong, is_valid, mask, missing_rules, score

print("=== جلسهٔ ۴۹: رمز عبور ===")
for value in ["Str0ng!Pass", "alllowercase", "Abcdef1!", "Abc def1!", "12345678", "Abcdef1"]:
    print(f"{value:16} valid={is_valid(value)!s:5} score={score(value)} missing={missing_rules(value)}")
print()
print(f"is_strong('alllower1!') → {is_strong('alllower1!')}")
print(f"is_strong('Str0ng!Pass') → {is_strong('Str0ng!Pass')}")
print(f"has_repeats('aaa1!xyz') → {has_repeats('aaa1!xyz')}")
print(f"has_repeats('Aaa1!xyz') → {has_repeats('Aaa1!xyz')}")
print(f"mask('Str0ng!Pass') → {mask('Str0ng!Pass')}")
print()
print("=== مقایسه با خط جدید ===")
length_re = re.compile(r"^[\s\S]{8,64}$")
value = "Abcdef1!" + chr(10)
print(f"$ با {value!r} → {length_re.match(value) is not None}")
print(f"valid با خط جدید → {is_valid('Abcde1!' + chr(10) + 'xyz')}")
print()
print("=== مقایسهٔ \\d با ارقام فارسی ===")
persian = "Secret!\u06f1\u06f2\u06f3"
print(f"{persian!r} با \\d → {re.search('[0-9]', persian) is None} (False یعنی رقم پیدا نشد)")
print(f"{persian!r} با [0-9] → {re.search('[0-9]', persian) is not None}")
