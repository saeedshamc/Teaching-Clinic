"""پاسخ تمرین‌های جلسهٔ ۱."""

import re

SOLVED = [
    {
        "id": 1,
        "title": "متن ثابت cat",
        "pattern": "cat",
        "flags": 0,
        "positives": ["cat", "concatenate"],
        "negatives": ["CAT", "c a t", "CaT"],
        "answer": "الگوی ثابت همان رشته را با حساسیت به بزرگی/کوچکی حرف می‌گیرد.",
    },
    {
        "id": 2,
        "title": "سه‌حرفی از c تا t",
        "pattern": "c.t",
        "flags": 0,
        "positives": ["cat", "cut", "c9t"],
        "negatives": ["ct", "coat"],
        "answer": "نقطه دقیقاً یک کاراکتر است؛ ct کاراکتری ندارد و coat دو کاراکتر بین c و t دارد. catx هم match می‌شود چون الگو بخشی از رشته را می‌گیرد.",
    },
    {
        "id": 3,
        "title": "عبارت 1+1",
        "pattern": r"1\+1",
        "flags": 0,
        "positives": ["1+1=2"],
        "negatives": ["111", "2+2=4"],
        "answer": "علامت + متاکاراکتر است؛ با \\+ به متن ثابت تبدیل می‌شود.",
    },
    {
        "id": 4,
        "title": "تاریخ شمسی 1403/05/17",
        "pattern": r"\d\d\d\d/\d\d/\d\d",
        "flags": 0,
        "positives": ["1403/05/17", "تاریخ: 1402/12/29"],
        "negatives": ["1403-05-17", "1403/5/17"],
        "answer": "اسلش متاکاراکتر نیست و escape لازم ندارد؛ فقط در سینتکس literal جاوااسکریپت باید \\/ نوشته شود.",
    },
    {
        "id": 5,
        "title": "قیمت $12.50",
        "pattern": r"\$\d\d\.\d\d",
        "flags": 0,
        "positives": ["$12.50", "قیمت $99.00"],
        "negatives": ["$1.5", "12.50", "$abc.de"],
        "answer": "$ لنگر انتهای رشته است، پس برای متن ثابت \\$ لازم است. نقطه هم هر کاراکتری است، پس \\. لازم است.",
    },
    {
        "id": 6,
        "title": "خطوطی که با ERROR شروع می‌شوند",
        "pattern": r"^ERROR",
        "flags": re.MULTILINE,
        "positives": ["ERROR: disk full", "ok\nERROR: timeout"],
        "negatives": ["INFO: ERROR: retry", "error: disk full"],
        "answer": "بدون MULTILINE، ^ فقط ابتدای کل متن است؛ با آن، ابتدای هر خط لنگر می‌شود.",
    },
    {
        "id": 7,
        "title": "نام فایل report_2026-01.pdf",
        "pattern": r"report_\d\d\d\d-\d\d\.pdf",
        "flags": 0,
        "positives": ["report_2026-01.pdf"],
        "negatives": ["report_26-01.pdf", "report_2026-01.txt"],
        "answer": "خط تیره و زیرخط متن ثابت‌اند؛ نقطه باید escape شود وگرنه هر کاراکتری را می‌پذیرد.",
    },
    {
        "id": 8,
        "title": "مسیر ویندوزی C:\\temp\\new.txt",
        "pattern": r"C:\\temp\\new\.txt",
        "flags": 0,
        "positives": ["C:\\temp\\new.txt"],
        "negatives": ["C:/temp/new.txt", "C:\\temp\\old.txt"],
        "answer": "با رشتهٔ خام، هر بک‌اسلش مسیر با دو بک‌اسلش در الگو نوشته می‌شود و نقطه هم escape می‌شود.",
    },
]


def matches(case, text):
    return re.search(case["pattern"], text, case["flags"]) is not None
