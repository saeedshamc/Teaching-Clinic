"""جلسهٔ ۶۰: کتابخانهٔ الگو — هر الگو با نمونه، نگهبان و تست."""

import re

OCTET = r"(?:25[0-5]|2[0-4][0-9]|1[0-9]{2}|[1-9]?[0-9])"

LIBRARY = [
    {
        "id": "email",
        # برچسب دامنه جدا سنجیده می‌شود: `a@b..com` نباید بگذرد.
        "pattern": re.compile(
            r"^[A-Za-z0-9._%+-]+@(?:[A-Za-z0-9](?:[A-Za-z0-9-]*[A-Za-z0-9])?\.)+[A-Za-z]{2,}\Z"
        ),
        "description": "ایمیل با بخش محلی و دامنه و TLD دو حرفی یا بیشتر",
        "good": ["a@b.co", "first.last+tag@sub.example.com"],
        "bad": ["a@b", "a@b..com", "@b.co"],
    },
    {
        "id": "url",
        "pattern": re.compile(r"^https?://[^\s/?#]+(?:[/?#]\S*)?\Z", re.I),
        "description": "نشانی http و https",
        "good": ["https://a.com", "http://a.io/x?y=1#z"],
        "bad": ["ftp://a.com", "a.com", "https://"],
    },
    {
        "id": "ipv4",
        "pattern": re.compile(rf"^{OCTET}(?:\.{OCTET}){{3}}\Z"),
        "description": "IPv4 با محدودهٔ درست هر بخش",
        "good": ["0.0.0.0", "192.168.1.1", "255.255.255.255"],
        "bad": ["256.1.1.1", "1.2.3", "01.2.3.4"],
    },
    {
        "id": "iso-date",
        "pattern": re.compile(r"^[0-9]{4}-(?:0[1-9]|1[0-2])-(?:0[1-9]|[12][0-9]|3[01])\Z"),
        "description": "تاریخ ISO با ماه و روز در محدوده (تقویم جدا)",
        "good": ["2024-01-31", "2024-12-01"],
        "bad": ["2024-13-01", "2024-1-1", "2024-00-10"],
    },
    {
        "id": "iran-mobile",
        "pattern": re.compile(r"^(?:\+98|0098|0)9[0-9]{9}\Z"),
        "description": "موبایل ایران در سه شکل نوشتن",
        "good": ["09123456789", "+989123456789", "00989123456789"],
        "bad": ["0912345678", "02188776655"],
    },
    {
        "id": "hex-color",
        "pattern": re.compile(r"^#(?:[0-9a-f]{3}|[0-9a-f]{6})\Z", re.I),
        "description": "رنگ هگز سه یا شش رقمی",
        "good": ["#fff", "#A1B2C3"],
        "bad": ["fff", "#ggg", "#12345"],
    },
    {
        "id": "slug",
        "pattern": re.compile(r"^[a-z0-9]+(?:-[a-z0-9]+)*\Z"),
        "description": "نامک با حرف کوچک و رقم و خط تیره",
        "good": ["regex-course", "a1"],
        "bad": ["Regex-Course", "-a", "a--b"],
    },
    {
        "id": "uuid",
        "pattern": re.compile(
            r"^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}\Z", re.I
        ),
        "description": "UUID نسخهٔ ۱ تا ۵",
        "good": ["123e4567-e89b-12d3-a456-426614174000"],
        "bad": ["123e4567-e89b-02d3-a456-426614174000", "not-a-uuid"],
    },
]


def get(pattern_id):
    for entry in LIBRARY:
        if entry["id"] == pattern_id:
            return entry
    return None


def validate(pattern_id, value):
    entry = get(pattern_id)
    if not entry:
        return {"ok": False, "reason": "unknown-pattern"}
    raw = str(value or "")
    if len(raw) > 1024:
        return {"ok": False, "reason": "too-long"}
    ok = entry["pattern"].search(raw) is not None
    return {"ok": ok, "reason": "" if ok else "format"}


def ids():
    return [entry["id"] for entry in LIBRARY]


def self_test():
    rows = []
    for entry in LIBRARY:
        failures = []
        for value in entry["good"]:
            if entry["pattern"].search(value) is None:
                failures.append(f"good:{value}")
        for value in entry["bad"]:
            if entry["pattern"].search(value) is not None:
                failures.append(f"bad:{value}")
        if not entry["good"] or not entry["bad"]:
            failures.append("missing-examples")
        rows.append(
            {
                "id": entry["id"],
                "cases": len(entry["good"]) + len(entry["bad"]),
                "ok": not failures,
                "failures": failures,
            }
        )
    return rows


def describe(pattern_id):
    entry = get(pattern_id)
    if not entry:
        return ""
    return f"{entry['id']}: {entry['description']} ({entry['pattern'].pattern})"


def validate_all(values):
    return {name: validate(name, value) for name, value in values.items()}
