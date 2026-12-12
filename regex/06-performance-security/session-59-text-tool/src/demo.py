"""نمایش جلسهٔ ۵۹."""

from texttool import clean, entities, report, stats, summary

RAW = """<h2>  يك گزارشِ كوتاه </h2>
<p>سلام   دنيا ! اين متن <b>خام</b> است و از HTML امده.</p>
<p>ايميل: a@b.co و نشانی: https://a.com/x و تلفن: 09123456789 و تاريخ: 2024-01-31</p>
<p>#تست #متن و @Sara</p>


"""

print("=== جلسهٔ ۵۹: پاک‌سازی متن ===")
print("--- خام ---")
print(repr(RAW))
print("--- پاک ---")
print(clean(RAW))
print()
print(f"summary → {summary(RAW, 2)!r}")
print()
print("=== موجودیت‌ها ===")
print(entities(RAW))
print()
print("=== آمار ===")
print(stats(RAW))
print()
print("=== گزارش ===")
print(report(RAW))
