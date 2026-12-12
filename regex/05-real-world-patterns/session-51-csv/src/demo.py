"""نمایش جلسهٔ ۵۱."""

import csv
import io

from csv_tools import column_counts, split_csv, to_csv_line

print("=== جلسهٔ ۵۱: CSV ===")
rows = [
    "name,city,note",
    'ali,"Tehran, Iran","say ""hi"""',
    "sara,Shiraz,",
]
for row in rows:
    print(f"{row:38} → {split_csv(row)}")
print()
print(f"to_csv_line → {to_csv_line(['a', 'b,c', 'say \"hi\"'])}")
print(f"column_counts → {column_counts(rows)}")
print()
print("=== مقایسه با split ساده ===")
line = 'ali,"Tehran, Iran",x'
print(f"split(',')  → {line.split(',')}")
print(f"split_csv   → {split_csv(line)}")
print()
print("=== مقایسه با csv استاندارد ===")
text = 'ali,"Tehran, Iran",x\nsara,"a\nb",y\n'
print(f"csv.reader → {list(csv.reader(io.StringIO(text)))}")
print(f"split_csv خط اول → {split_csv(text.splitlines()[0])}")
