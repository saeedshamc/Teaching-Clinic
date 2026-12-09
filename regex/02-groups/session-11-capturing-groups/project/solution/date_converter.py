"""مبدل تاریخ با گروه‌های capturing."""

import re

ISO = re.compile(r"^(\d{4})-(\d{2})-(\d{2})$")

STYLES = {
    "iso": r"\g<1>-\g<2>-\g<3>",
    "dmy": r"\g<3>/\g<2>/\g<1>",
    "mdy": r"\g<2>/\g<3>/\g<1>",
}


def convert(value, style="iso"):
    """تاریخ ISO را به قالب خواسته‌شده برمی‌گرداند؛ نامعتبر → None."""
    if style not in STYLES:
        raise ValueError(f"قالب «{style}» شناخته نشده است")

    text = str(value).strip() if value is not None else ""
    if ISO.search(text) is None:
        return None
    return ISO.sub(STYLES[style], text)


def convert_all(items, style="iso"):
    """تبدیل گروهی با گزارش تعداد موفق و ناموفق."""
    converted = {}
    errors = {}
    for key, value in items.items():
        result = convert(value, style)
        if result is None:
            errors[key] = f"تاریخ نامعتبر: {value}"
        else:
            converted[key] = result

    return {
        "ok": not errors,
        "converted": converted,
        "errors": errors,
        "succeeded": len(converted),
        "failed": len(errors),
    }


if __name__ == "__main__":
    print("=== مبدل تاریخ ===")
    print(
        f"2024-07-15 → iso: {convert('2024-07-15', 'iso')}"
        f" | dmy: {convert('2024-07-15', 'dmy')}"
        f" | mdy: {convert('2024-07-15', 'mdy')}"
    )

    print("=== پردازش گروهی ===")
    report = convert_all({"a": "2024-07-15", "b": "2024-7-15"}, "dmy")
    print(report)

    print("=== قالب ناشناخته ===")
    try:
        convert("2024-07-15", "ymd")
    except ValueError as error:
        print(f"خطا: {error}")
