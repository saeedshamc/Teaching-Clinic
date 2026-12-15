"""پروژهٔ ۰۸: پارسر INI و کلید-مقدار با نقل‌قول و درج ${key}."""

import re

SECTION_RE = re.compile(r"^\[([A-Za-z0-9_.-]+)\]$")
KEY_RE = re.compile(r"^([A-Za-z_][A-Za-z0-9_.-]*)\s*[:=]\s*(.*)$")
DOUBLE_RE = re.compile(r'^"((?:[^"\\]|\\.)*)"$')
SINGLE_RE = re.compile(r"^'([^']*)'$")
INLINE_COMMENT = re.compile(r"\s+[;#].*$")
VAR_RE = re.compile(r"\$\{([A-Za-z_][A-Za-z0-9_.-]*)\}")


def _unescape_double(text):
    def repl(match):
        ch = match.group(1)
        if ch == "n":
            return "\n"
        if ch == "t":
            return "\t"
        return ch

    return re.sub(r"\\(.)", repl, text)


def clean_value(raw):
    text = raw.strip()
    if text.startswith('"'):
        match = DOUBLE_RE.match(text)
        if not match:
            return None, "unterminated quote"
        return _unescape_double(match.group(1)), None
    if text.startswith("'"):
        match = SINGLE_RE.match(text)
        if not match:
            return None, "unterminated quote"
        return match.group(1), None
    return INLINE_COMMENT.sub("", text).strip(), None


def interpolate(data):
    for section in data:
        for key in list(data[section]):
            value = data[section][key]

            def lookup(match, section=section):
                name = match.group(1)
                if name in data[section]:
                    return data[section][name]
                if name in data["default"]:
                    return data["default"][name]
                return "${" + name + "}"

            for _ in range(10):
                nxt = VAR_RE.sub(lookup, value)
                if nxt == value:
                    break
                value = nxt
            data[section][key] = value
    return data


def parse_config(text, interpolate_values=True):
    data = {"default": {}}
    errors = []
    section = "default"

    for index, raw_line in enumerate(str(text).splitlines()):
        line_no = index + 1
        line = raw_line.strip()
        if line == "" or line.startswith(";") or line.startswith("#"):
            continue

        if line.startswith("["):
            match = SECTION_RE.match(line)
            if not match:
                errors.append({"line": line_no, "message": "bad section header"})
                continue
            section = match.group(1)
            data.setdefault(section, {})
            continue

        match = KEY_RE.match(line)
        if not match:
            errors.append({"line": line_no, "message": "bad line"})
            continue
        value, error = clean_value(match.group(2))
        if error:
            errors.append({"line": line_no, "message": error})
            continue
        data[section][match.group(1)] = value

    if interpolate_values:
        interpolate(data)
    return {"data": data, "errors": errors}


if __name__ == "__main__":
    import json

    sample = "\n".join(
        [
            "; app config",
            "name = demo ; inline comment",
            'mode = "a # b"',
            'greeting = "hello\\nworld"',
            "path = 'C:\\temp'",
            "[db]",
            "host = localhost",
            "port: 5432",
            "dsn = postgres://${host}:${port}/${name}",
            "bad line without separator",
            "[broken",
        ]
    )

    result = parse_config(sample)
    print(json.dumps(result["data"], indent=2))
    print("--- errors ---")
    for err in result["errors"]:
        print(f"line {err['line']}: {err['message']}")
