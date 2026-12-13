"""پروژهٔ ۰۲: پارس خط لاگ و پرس‌وجوی کوچک روی آن."""

import re

LINE = re.compile(r'^(\S+)\s+level=(\w+)\s+status=([0-9]{3})\s+msg="((?:\\.|[^"\\])*)"\Z')
TERM = re.compile(r"^(-)?([a-z][a-z0-9_]*)(~|>=|<=|=|>|<)(.+)\Z")
FIELDS = ("time", "level", "status", "msg")
OPS = {"~", ">=", "<=", "=", ">", "<"}
UNESCAPE = re.compile(r'\\(["\\])')


def parse_line(line):
    match = LINE.match(str(line).strip())
    if not match:
        raise SyntaxError(f"bad log line: {line}")
    return {
        "time": match.group(1),
        "level": match.group(2),
        "status": int(match.group(3)),
        "msg": UNESCAPE.sub(r"\1", match.group(4)),
    }


def parse_log(text):
    records = []
    for raw in str(text).splitlines():
        line = raw.strip()
        if not line or line.startswith("#"):
            continue
        records.append(parse_line(line))
    return records


def compile_term(text):
    match = TERM.match(text)
    if not match:
        raise SyntaxError(f"bad term: {text}")
    negated, field, op, raw = match.groups()
    if field not in FIELDS:
        raise SyntaxError(f"unknown field: {field}")
    if op not in OPS:
        raise SyntaxError(f"unknown operator: {op}")

    if op == "~":
        try:
            pattern = re.compile(raw, re.I)
        except re.error as err:
            raise SyntaxError(f"bad pattern: {raw}") from err

        def check(value, pattern=pattern):
            return pattern.search(str(value)) is not None

    elif op == "=":
        want = raw.lower()

        def check(value, want=want):
            return str(value).lower() == want

    else:
        try:
            want_num = float(raw)
        except ValueError as err:
            raise SyntaxError(f"bad number: {raw}") from err

        def check(value, want_num=want_num, op=op):
            got = float(value)
            if op == ">":
                return got > want_num
            if op == "<":
                return got < want_num
            if op == ">=":
                return got >= want_num
            return got <= want_num

    if negated:
        return lambda record: not check(record[field])
    return lambda record: check(record[field])


def compile_query(query):
    terms = [term for term in str(query).strip().split() if term]
    if not terms:
        raise SyntaxError("empty query")
    tests = [compile_term(term) for term in terms]

    def fn(record):
        return all(test(record) for test in tests)

    fn.terms = terms
    return fn


def search(records, query):
    fn = compile_query(query)
    return [record for record in records if fn(record)]


if __name__ == "__main__":
    log = "\n".join(
        [
            '2024-05-01T10:00:00Z level=info status=200 msg="started ok"',
            '2024-05-01T10:00:01Z level=error status=500 msg="db timeout after 3s"',
            '2024-05-01T10:00:02Z level=warn status=429 msg="rate limit, retry"',
            '2024-05-01T10:00:03Z level=error status=503 msg="cache miss timeout"',
        ]
    )
    records = parse_log(log)
    print(f"records={len(records)}")
    for query in ["level=error", "msg~timeout", "status>=500", "level=error -msg~cache", "status<500"]:
        hits = search(records, query)
        print(f"{query:<24} {len(hits)}  {','.join(str(r['status']) for r in hits)}")
    try:
        compile_query("color=red")
    except SyntaxError as err:
        print(f"error → {err}")
