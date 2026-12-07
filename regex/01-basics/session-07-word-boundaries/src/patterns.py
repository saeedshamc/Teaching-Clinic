"""الگوهای جلسهٔ ۷: مرز واژه."""

import re

CASES = [
    {
        "name": r"\bcat\b کلمهٔ کامل",
        "pattern": r"\bcat\b",
        "positives": ["a cat.", "cat", "cat-food"],
        "negatives": ["concatenate", "cats", "scat"],
        "note": "مرز واژه بین کاراکتر واژه و غیرواژه.",
    },
    {
        "name": r"\bcat فقط شروع واژه",
        "pattern": r"\bcat",
        "positives": ["cat", "cats", "cat!"],
        "negatives": ["concat", "scat"],
        "note": "ابتدای واژه قید می‌شود.",
    },
    {
        "name": r"cat\b فقط پایان واژه",
        "pattern": r"cat\b",
        "positives": ["cat", "copycat", "cat!"],
        "negatives": ["cats", "catalog"],
        "note": "انتهای واژه.",
    },
    {
        "name": r"\Bcat\B داخل واژه",
        "pattern": r"\Bcat\B",
        "positives": ["concatenate", "copycatx"],
        "negatives": ["cat", "a cat", "cats"],
        "note": "\\B یعنی مرز واژه نباشد.",
    },
    {
        "name": r"\b\d\d\b عدد کامل",
        "pattern": r"\b\d\d\b",
        "positives": ["a 42 b", "42"],
        "negatives": ["421", "a42"],
        "note": "اعداد هم واژه‌اند.",
    },
    {
        "name": "دو مرز در یک الگو",
        "pattern": r"\bfoo\b",
        "positives": ["foo", "a foo b", "(foo)"],
        "negatives": ["foobar", "barfoo"],
        "note": "کلمهٔ مستقل foo.",
    },
    {
        "name": "مرز در ابتدای متن",
        "pattern": r"\bword",
        "positives": ["word here", "a word"],
        "negatives": ["sword"],
        "note": "ابتدای متن هم مرز است.",
    },
    {
        "name": "مرز با خط تیره",
        "pattern": r"\bfoo\b",
        "positives": ["foo-bar"],
        "negatives": ["foobar"],
        "note": "خط تیره غیرواژه است.",
    },
]


def matches(case, text):
    return re.search(case["pattern"], text) is not None


def persian_boundary_demo():
    """در Python، حروف فارسی کاراکتر واژه‌اند و \\b با آن‌ها کار می‌کند."""
    return {
        "persianWordBoundary": bool(re.search(r"\bسلام\b", "سلام دنیا")),
        "asciiWordBoundary": bool(re.search(r"\bhello\b", "hello world")),
        "underscoreIsWord": bool(re.search(r"\bfoo_bar\b", "foo_bar")),
    }
