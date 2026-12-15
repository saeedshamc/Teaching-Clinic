"""پروژهٔ ۰۹: ترمیم CSV شکسته: نقل‌قول، خط تیره‌دار، تعداد ستون."""

import re


def quote_count(text):
    return text.count('"')


def join_records(text, fixes):
    lines = re.sub(r"\r\n?", "\n", str(text)).split("\n")
    records = []
    pending = None
    start_line = 0

    for index, line in enumerate(lines):
        line_no = index + 1
        if pending is None:
            pending = line
            start_line = line_no
        else:
            pending += "\n" + line
            fixes.append(f"line {start_line}: unclosed quote joined with next line")
        if quote_count(pending) % 2 == 0:
            records.append({"text": pending, "line": start_line})
            pending = None

    if pending is not None:
        records.append({"text": pending, "line": start_line})
        fixes.append(f"line {start_line}: unclosed quote at end of input")
    return records


def parse_record(text, line_no, fixes):
    fields = []
    n = len(text)
    i = 0

    while True:
        start = i
        while i < n and text[i] in " \t":
            i += 1

        if i < n and text[i] == '"':
            i += 1
            value = ""
            closed = False
            while i < n:
                ch = text[i]
                if ch == '"':
                    if i + 1 < n and text[i + 1] == '"':
                        value += '"'
                        i += 2
                        continue
                    j = i + 1
                    while j < n and text[j] != ",":
                        j += 1
                    rest = text[i + 1:j]
                    if '"' not in rest:
                        closed = True
                        i += 1
                        break
                    value += '"'
                    fixes.append(f"line {line_no}: stray quote inside quoted field")
                    i += 1
                    continue
                value += ch
                i += 1
            if not closed:
                fixes.append(f"line {line_no}: unclosed quote in field")
            while i < n and text[i] in " \t":
                i += 1
            if i < n and text[i] != ",":
                trailing = ""
                while i < n and text[i] != ",":
                    trailing += text[i]
                    i += 1
                trimmed = trailing.strip()
                if trimmed:
                    value = f"{value} {trimmed}" if value else trimmed
                    fixes.append(f"line {line_no}: text after closing quote")
            fields.append(value)
        else:
            i = start
            value = ""
            while i < n and text[i] != ",":
                value += text[i]
                i += 1
            trimmed = value.strip()
            if trimmed != value:
                fixes.append(f"line {line_no}: trimmed spaces around field")
            fields.append(trimmed)

        if i < n and text[i] == ",":
            i += 1
            continue
        break
    return fields


def format_field(field):
    needs_quote = re.search(r'[",\n]', field) or re.search(r"^[ \t]|[ \t]$", field)
    if not needs_quote:
        return field
    return '"' + field.replace('"', '""') + '"'


def format_row(row):
    return ",".join(format_field(field) for field in row)


def fix_csv(text, columns=None):
    fixes = []
    records = join_records(text, fixes)
    rows = []

    for record in records:
        if record["text"].strip() == "":
            continue
        rows.append({"row": parse_record(record["text"], record["line"], fixes), "line": record["line"]})

    for item in rows:
        if not columns:
            continue
        if len(item["row"]) > columns:
            extra = item["row"][columns - 1:]
            item["row"] = item["row"][:columns - 1] + [",".join(extra)]
            fixes.append(f"line {item['line']}: merged {len(extra)} extra fields")
        elif len(item["row"]) < columns:
            missing = columns - len(item["row"])
            item["row"].extend([""] * missing)
            fixes.append(f"line {item['line']}: padded {missing} missing fields")

    csv = "\n".join(format_row(item["row"]) for item in rows)
    return {"csv": csv, "rows": [item["row"] for item in rows], "fixes": fixes}


if __name__ == "__main__":
    sample = "\r\n".join(
        [
            "id,name,city",
            "1,Ali,Tehran",
            '2,"Reza, Jr",Shiraz',
            '3,"line one',
            'line two",Isfahan',
            '4,"say "hi" now",Tabriz',
            '5,"extra text" here,Kish',
            "6,Short",
        ]
    )

    result = fix_csv(sample, columns=3)
    print("--- csv ---")
    print(result["csv"])
    print("--- fixes ---")
    for fix in result["fixes"]:
        print(fix)
