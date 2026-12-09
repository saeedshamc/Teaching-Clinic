"""پرکردن placeholderهای {{name}} با تنبل."""

import json
import re

PLACEHOLDER = re.compile(r"\{\{(.+?)\}\}")
GREEDY = re.compile(r"\{\{(.+)\}\}")


def find_placeholders(text):
    return [m.group(1).strip() for m in PLACEHOLDER.finditer(str(text or ""))]


def fill(text, values):
    missing = []
    replaced = 0

    def _replace(match):
        nonlocal replaced
        key = match.group(1).strip()
        if key not in values:
            if key not in missing:
                missing.append(key)
            return match.group(0)
        replaced += 1
        return str(values[key])

    output = PLACEHOLDER.sub(_replace, str(text or ""))
    return {"text": output, "missing": missing, "replaced": replaced}


if __name__ == "__main__":
    template = "سلام {{name}}، سفارش {{id}} آماده است"

    print("=== پیدا کردن placeholderها ===")
    print(f"{json.dumps(template, ensure_ascii=False)} → {json.dumps(find_placeholders(template))}")

    print("=== جایگزینی ===")
    filled = fill(template, {"name": "علی", "id": 1024})
    print(f"{json.dumps(template, ensure_ascii=False)} → {json.dumps(filled['text'], ensure_ascii=False)}")

    print("=== کلید ناموجود ===")
    print(json.dumps(fill("سلام {{name}}", {}), ensure_ascii=False, separators=(",", ":")))

    print("=== تله: حریص ===")
    two = "{{a}} و {{b}}"
    print(
        f"{json.dumps(two, ensure_ascii=False)} با \\{{\\{{(.+)\\}}\\}} → "
        f"کل رشته یک placeholder: {json.dumps(GREEDY.search(two).group(1), ensure_ascii=False)}"
    )
