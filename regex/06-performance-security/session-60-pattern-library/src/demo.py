"""نمایش جلسهٔ ۶۰."""

from patterns import LIBRARY, describe, ids, self_test, validate

print("=== جلسهٔ ۶۰: کتابخانهٔ الگو ===")
rows = self_test()
print("id".ljust(14) + "case".rjust(6) + "  ok")
for row in rows:
    print(f"{row['id']:14}{row['cases']:>6}  {row['ok']}")
print()
print(f"همه پاس شد: {all(row['ok'] for row in rows)}")
print(f"تعداد الگو: {len(ids())}")
print()
print("=== نمونهٔ استفاده ===")
for pattern_id, value in [
    ("email", "a@b.co"),
    ("email", "a@b"),
    ("slug", "Regex Course"),
    ("uuid", "123e4567-e89b-12d3-a456-426614174000"),
]:
    print(f"{pattern_id:7} {value!r:40} {validate(pattern_id, value)}")
print()
print("=== مستندها ===")
for entry in LIBRARY[:3]:
    print(describe(entry["id"]))
