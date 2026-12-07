"""الگوهای جلسهٔ ۳: متن ثابت، متاکاراکتر، escape."""

import re

CASES = [
    {
        "name": "متن ثابت ساده",
        "pattern": "hello",
        "positives": ["hello world", "say hello"],
        "negatives": ["Hello", "helo"],
        "note": "حروف ثابت یکی‌یکی مقایسه می‌شوند؛ بزرگی/کوچکی مهم است.",
    },
    {
        "name": "نقطهٔ escape‌شده در نام فایل",
        "pattern": r"a\.b",
        "positives": ["a.b", "file a.b و"],
        "negatives": ["axb", "a b", "aab"],
        "note": "بدون escape، a.b هر سه‌کاراکتری مثل axb را هم می‌گیرد.",
    },
    {
        "name": "پرانتز به‌عنوان متن",
        "pattern": r"\(x\)",
        "positives": ["(x)", "مقدار (x) است"],
        "negatives": ["x", "(y)"],
        "note": "پرانتز گروه‌بندی است؛ برای متن واقعی باید escape شود.",
    },
    {
        "name": "براکت به‌عنوان متن",
        "pattern": r"\[done\]",
        "positives": ["[done]"],
        "negatives": ["done", "[Done]"],
        "note": "بدون escape، [done] یک کلاس کاراکتر است.",
    },
    {
        "name": "همهٔ متاکاراکترها به‌صورت متن",
        "pattern": r"\^\$\.\*\+\?\(\)\[\]\{\}\|\\",
        "positives": ["^$.*+?()[]{}|\\"],
        "negatives": ["^$.*+?()[]{}|", "abc"],
        "note": "ده متاکاراکتر پایه + خود بک‌اسلش.",
    },
    {
        "name": "مسیر ویندوزی با بک‌اسلش",
        "pattern": r"C:\\Users",
        "positives": ["C:\\Users\\saeed"],
        "negatives": ["C:/Users", "C:Users"],
        "note": "در الگو هر بک‌اسلش واقعی با دو بک‌اسلش نوشته می‌شود.",
    },
    {
        "name": "متن یونیکد ساده",
        "pattern": "سلام",
        "positives": ["سلام دنیا", "بگو سلام"],
        "negatives": ["سلم", "SALAM"],
        "note": "حروف فارسی هم متن ثابت‌اند.",
    },
    {
        "name": "escape علامت دلار",
        "pattern": r"\$\d\d",
        "positives": ["$42", "قیمت $99"],
        "negatives": ["42", "$4"],
        "note": "$ بدون escape لنگر انتهای رشته است.",
    },
]


def matches(case, text):
    return re.search(case["pattern"], text) is not None


def find_all(case, text):
    return [(m.group(0), m.start()) for m in re.finditer(case["pattern"], text)]


def escape_regex(text):
    """همان کاری که re.escape می‌کند، برای مقایسه با نسخهٔ JS."""
    return re.escape(str(text))
