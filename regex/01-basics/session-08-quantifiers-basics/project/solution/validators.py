"""پاسخ پروژهٔ جلسهٔ ۸: اعتبارسنجی با کمیت‌سنج."""

import re

RULES = {
    "year": re.compile(r"^\d{4}$"),
    "pin": re.compile(r"^\d{4}$"),
    "hexColor": re.compile(r"^#[0-9a-fA-F]{6}$"),
    "isoDate": re.compile(r"^\d{4}-\d{2}-\d{2}$"),
    "phoneDigits": re.compile(r"^\d{7,15}$"),
}


def is_year(text):
    return bool(RULES["year"].fullmatch(text))


def is_pin(text):
    return bool(RULES["pin"].fullmatch(text))


def is_hex_color(text):
    return bool(RULES["hexColor"].fullmatch(text))


def is_iso_date(text):
    return bool(RULES["isoDate"].fullmatch(text))


def is_phone_digits(text):
    return bool(RULES["phoneDigits"].fullmatch(text))


def digit_runs(text):
    return [m.group(0) for m in re.finditer(r"\d+", text)]


def format_report(values):
    return "\n".join(
        [
            "=== اعتبارسنجی ===",
            f'isYear("{values["year"]}") = {str(is_year(values["year"])).lower()}',
            f'isPin("{values["pin"]}") = {str(is_pin(values["pin"])).lower()}',
            f'isHexColor("{values["hexColor"]}") = {str(is_hex_color(values["hexColor"])).lower()}',
            f'isIsoDate("{values["isoDate"]}") = {str(is_iso_date(values["isoDate"])).lower()}',
            f'isPhoneDigits("{values["phoneDigits"]}") = {str(is_phone_digits(values["phoneDigits"])).lower()}',
            f'digitRuns("{values["text"]}") = [{"، ".join(digit_runs(values["text"]))}]',
        ]
    )


if __name__ == "__main__":
    print(
        format_report(
            {
                "year": "1403",
                "pin": "0912",
                "hexColor": "#a1b2c3",
                "isoDate": "2026-12-07",
                "phoneDigits": "09121234567",
                "text": "a1 bb22 c333",
            }
        )
    )
