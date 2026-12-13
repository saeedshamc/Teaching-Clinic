"""پروژهٔ ۰۳: موتور قالب کوچک با شرط و فیلتر."""

import re

IF_BLOCK = re.compile(r"\{\{#if\s+([^{}]+?)\s*\}\}((?:(?!\{\{#if)[\s\S])*?)\{\{/if\}\}")
VAR = re.compile(r"\{\{\s*([A-Za-z_][\w.]*)(?:\s*\|\s*([^{}]+?))?\s*\}\}")
ELSE = "{{else}}"
ESCAPES = {"&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;"}


def _esc(value):
    return re.sub(r'[&<>"]', lambda m: ESCAPES[m.group(0)], str(value))


FILTERS = {
    "upper": lambda value: str(value).upper(),
    "lower": lambda value: str(value).lower(),
    "trim": lambda value: str(value).strip(),
    "len": lambda value: str(len(str(value))),
    "esc": _esc,
}


def strip_comments(text):
    """کامنت ممکن است تگ دیگری در خود داشته باشد؛ آکولادها را می‌شماریم."""
    out = []
    i = 0
    while i < len(text):
        start = text.find("{{!", i)
        if start == -1:
            out.append(text[i:])
            break
        out.append(text[i:start])
        depth = 0
        j = start
        while j < len(text):
            if text.startswith("{{", j):
                depth += 1
                j += 2
            elif text.startswith("}}", j):
                depth -= 1
                j += 2
                if depth == 0:
                    break
            else:
                j += 1
        if depth != 0:
            raise SyntaxError("unclosed comment")
        i = j
    return "".join(out)


def lookup(path, data):
    value = data
    for part in path.split("."):
        if not isinstance(value, dict) or part not in value:
            return None
        value = value[part]
    return value


def apply_filters(value, spec):
    out = value
    for raw in spec.split("|"):
        name = raw.strip()
        if not name:
            continue
        if name not in FILTERS:
            raise SyntaxError(f"unknown filter: {name}")
        out = FILTERS[name](out)
    return out


def split_else(body):
    index = body.find(ELSE)
    if index == -1:
        return body, ""
    return body[:index], body[index + len(ELSE) :]


def render(template, data=None):
    data = data or {}
    out = strip_comments(str(template))

    for _ in range(100):
        match = IF_BLOCK.search(out)
        if not match:
            break
        condition, body = match.group(1), match.group(2)
        yes, no = split_else(body)
        chosen = yes if lookup(condition, data) else no
        out = out[: match.start()] + chosen + out[match.end() :]
    if "{{#if" in out:
        raise SyntaxError("unclosed if block")

    def replace(match):
        path, spec = match.group(1), match.group(2)
        value = lookup(path, data)
        if value is None:
            raise NameError(f"missing-variable: {path}")
        return str(apply_filters(value, spec) if spec else value)

    return VAR.sub(replace, out)


if __name__ == "__main__":
    payload = {
        "name": "سارا",
        "user": {"city": "tehran"},
        "items": ["a", "b"],
        "admin": True,
        "note": "  hi  ",
        "html": "<b>&</b>",
    }
    template = "\n".join(
        [
            "سلام {{name|upper}} از {{user.city}}",
            "{{#if admin}}مدیر است{{else}}کاربر عادی است{{/if}}",
            "{{#if blocked}}بستهاست{{else}}{{#if admin}}دسترسی کامل{{/if}}{{/if}}",
            "note={{note|trim|len}} esc={{html|esc}}",
            "{{! این کامنت چاپ نمیشود }}",
        ]
    )
    print(render(template, payload))
    print("---")
    try:
        render("{{missing}}", payload)
    except NameError as err:
        print(f"NameError: {err}")
