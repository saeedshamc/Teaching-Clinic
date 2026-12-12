"""پاسخ تمرین‌های جلسهٔ ۵۱."""

import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent.parent / "src"))

from csv_tools import column_counts, split_csv, to_csv_line  # noqa: E402


def parse(text):
    raw = str(text or "").replace("\r\n", "\n").replace("\r", "\n")
    return [split_csv(line) for line in raw.split("\n") if line != ""]


def validate(rows):
    if not rows:
        return {"ok": True, "width": 0, "badRows": []}
    width = len(rows[0])
    bad = [index for index, row in enumerate(rows) if len(row) != width]
    return {"ok": not bad, "width": width, "badRows": bad}


def to_csv(rows):
    return "\n".join(to_csv_line(row) for row in rows)


def delimiter_of(line):
    raw = str(line or "")
    if "\t" in raw:
        return "\t"
    if ";" in raw and "," not in raw:
        return ";"
    return ","


def fixed_width(rows):
    width = validate(rows)["width"]
    out = []
    for row in rows:
        copy = list(row[:width])
        while len(copy) < width:
            copy.append("")
        out.append(copy)
    return out


def stats(rows):
    width = validate(rows)["width"]
    empty = sum(1 for row in rows for cell in row if cell == "")
    return {"rows": len(rows), "width": width, "emptyCells": empty}
