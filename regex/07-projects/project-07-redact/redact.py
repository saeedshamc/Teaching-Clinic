"""پروژهٔ ۰۷: پنهان‌سازی ایمیل، موبایل و کارت بانکی با boundary."""

import re

RULES = [
    {"name": "email", "label": "[EMAIL]", "regex": re.compile(r"[A-Za-z0-9._%+-]+@[A-Za-z0-9-]+(?:\.[A-Za-z0-9-]+)+")},
    {"name": "phone", "label": "[PHONE]", "regex": re.compile(r"(?<![0-9])(?:\+98|0)9[0-9]{9}(?![0-9])")},
    {"name": "card", "label": "[CARD]", "regex": re.compile(r"(?<![0-9])(?:[0-9]{4}[ -]?){3}[0-9]{4}(?![0-9])")},
]


def redact(text, placeholder=None, rules=RULES):
    out = str(text)
    for rule in rules:
        pattern = rule["regex"]
        if isinstance(pattern, str):
            pattern = re.compile(pattern)
        label = placeholder or rule["label"]
        out = pattern.sub(lambda _m: label, out)
    return out


def audit(text):
    source = str(text)
    counts = {}
    found = {}
    for rule in RULES:
        pattern = rule["regex"]
        if isinstance(pattern, str):
            pattern = re.compile(pattern)
        hits = pattern.findall(source)
        counts[rule["name"]] = len(hits)
        found[rule["name"]] = hits
    return {"counts": counts, "found": found}


if __name__ == "__main__":
    sample = "\n".join(
        [
            "user ali.reza@gmail.com phone 09121234567",
            "backup: +989121234567 and 0912-123-4567",
            "card 6037-9911-2345-6789 paid",
            "order 12345678901234567890 not a card",
            "code 99121234567 not a phone",
        ]
    )

    print("--- redacted ---")
    print(redact(sample))
    print("--- audit ---")
    counts = audit(sample)["counts"]
    print("{" + ", ".join(f'"{k}": {v}' for k, v in counts.items()) + "}")
    print("--- custom ---")
    print(redact("mail a@b.co", placeholder="***"))
