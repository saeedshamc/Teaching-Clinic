"""خروجی واقعی جلسهٔ ۴۴."""

from spec import CASES, doc_table, legacy_patterns, run_matrix

print("=== جلسهٔ ۴۴: ماتریس تست ===")
matrix = run_matrix(CASES)
for result in matrix["results"]:
    status = "PASS" if not result["failures"] else "FAIL"
    print(f"{status}  {result['name']:<14} {result['total']} نمونه  {result['pattern']}")
    for failure in result["failures"]:
        print(f"      {failure}")
print(f"جمع: {matrix['passed']}/{matrix['total']} پاس، {matrix['failed']} شکست")
print("")
print("=== مستند تولیدشده ===")
print(doc_table(CASES))
print("")
print("=== الگوهای قدیمی ===")
for row in legacy_patterns():
    print(f"{row['old']} → {row['new']}  ({row['reason']})")
