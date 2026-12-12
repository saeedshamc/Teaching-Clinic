"""جلسهٔ ۵۱: CSV — فیلد نقل‌قولی، نقل‌قول دوتایی و جداکنندهٔ داخل فیلد."""

import re

FIELD_RE = re.compile(r'(?:"((?:[^"]|"")*)"|([^,]*))(?:,|$)')
QUOTED_HEAD = re.compile(r'^"((?:[^"]|"")*)"')
QUOTED_RE = re.compile(r'^"(?:[^"]|"")*"\Z')
NEEDS_QUOTE_RE = re.compile(r'[",\n\r]')


def text(value):
    return str(value or "")


def split_csv(line):
    rest = text(line)
    fields = []
    while True:
        m = QUOTED_HEAD.match(rest) if rest.startswith('"') else None
        if m:
            fields.append(m.group(1).replace('""', '"'))
            rest = rest[m.end() :]
            if rest.startswith(","):
                rest = rest[1:]
                continue
            if rest == "":
                break
            comma = rest.find(",")
            fields[-1] += rest if comma == -1 else rest[:comma]
            if comma == -1:
                break
            rest = rest[comma + 1 :]
            continue
        comma = rest.find(",")
        if comma == -1:
            fields.append(rest)
            break
        fields.append(rest[:comma])
        rest = rest[comma + 1 :]
    return fields


def split_tsv(line):
    return text(line).split("\t")


def needs_quote(value):
    return NEEDS_QUOTE_RE.search(text(value)) is not None


def quote_field(value):
    raw = text(value)
    return '"' + raw.replace('"', '""') + '"' if needs_quote(raw) else raw


def to_csv_line(values):
    return ",".join(quote_field(value) for value in values)


def is_quoted(value):
    return QUOTED_RE.match(text(value)) is not None


def column_counts(lines):
    return [len(split_csv(line)) for line in lines]
