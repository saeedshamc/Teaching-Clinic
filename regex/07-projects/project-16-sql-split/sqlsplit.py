"""پروژهٔ ۱۶: جدا کردن دستورهای SQL با احترام به نقل‌قول، کامنت و $$."""

import re

DOLLAR_START = re.compile(r"^\$[A-Za-z_][A-Za-z0-9_]*\$|^\$\$")


def split_sql(text):
    source = str(text)
    statements = []
    current = ""
    i = 0

    def push():
        nonlocal current
        trimmed = current.strip()
        if trimmed != "":
            statements.append(trimmed)
        current = ""

    while i < len(source):
        ch = source[i]
        nxt = source[i + 1] if i + 1 < len(source) else ""

        if ch == "'" or ch == '"':
            quote = ch
            current += ch
            i += 1
            while i < len(source):
                c = source[i]
                current += c
                if c == quote:
                    if i + 1 < len(source) and source[i + 1] == quote:
                        current += source[i + 1]
                        i += 2
                        continue
                    i += 1
                    break
                i += 1
            continue

        if ch == "-" and nxt == "-":
            while i < len(source) and source[i] != "\n":
                current += source[i]
                i += 1
            continue

        if ch == "/" and nxt == "*":
            current += "/*"
            i += 2
            while i < len(source):
                if source[i] == "*" and source[i + 1 : i + 2] == "/":
                    current += "*/"
                    i += 2
                    break
                current += source[i]
                i += 1
            continue

        if ch == "$":
            match = DOLLAR_START.match(source[i:])
            if match:
                tag = match.group(0)
                close = source.find(tag, i + len(tag))
                if close != -1:
                    current += source[i : close + len(tag)]
                    i = close + len(tag)
                    continue

        if ch == ";":
            push()
            i += 1
            continue

        current += ch
        i += 1

    push()
    return statements


if __name__ == "__main__":
    sql = "\n".join(
        [
            "-- first query; with semicolon in comment",
            "SELECT 'a;b' AS txt, \"col;name\" FROM t WHERE x = 1;",
            "/* block; comment */ INSERT INTO t VALUES ('it''s ok');",
            "CREATE FUNCTION f() RETURNS void AS $fn$ BEGIN PERFORM 1; END; $fn$ LANGUAGE plpgsql;",
            "SELECT 1",
        ]
    )

    parts = split_sql(sql)
    print(f"count \u2192 {len(parts)}")
    for index, part in enumerate(parts):
        print(f"--- {index + 1} ---")
        print(part)
