"""همان الگوهای جستجو، در پایتون."""

import re

CASES = [
    {"name": "واژهٔ cat", "pattern": r"\bcat\b", "positives": ["a cat"], "negatives": ["concat"]},
    {"name": "TODO", "pattern": "TODO", "positives": ["TODO: fix"], "negatives": ["todo"]},
    {"name": "عدد", "pattern": r"[0-9]+", "positives": ["a1b22"], "negatives": ["abc"]},
    {"name": "هگز", "pattern": r"#[0-9a-f]{6}", "positives": ["#a1b2c3"], "negatives": ["#a1b2c"]},
    {"name": "نقطهٔ متنی", "pattern": r"a\.b", "positives": ["a.b"], "negatives": ["axb"]},
    {"name": "چندخطی", "pattern": r"a\nb", "positives": ["a\nb"], "negatives": ["ab"]},
]


def text(value):
    return str(value or "")


def count_matches(lines, pattern):
    return sum(len(re.findall(pattern, line)) for line in lines)


def files_with(files, pattern):
    return sorted(name for name, content in files.items() if re.search(pattern, content))


def first_match_line(lines, pattern):
    for index, line in enumerate(lines, 1):
        if re.search(pattern, line):
            return index
    return None
