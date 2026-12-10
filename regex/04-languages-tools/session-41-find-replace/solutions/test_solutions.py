"""تست پاسخ‌های جلسهٔ ۴۱."""

import re

from solutions import preview, replace_all, replace_in_files, replace_multiline, template


def test_replace_all():
    assert replace_all("a1b22", r"(\d+)", r"[\1]") == "a[1]b[22]"
    assert replace_all("12", r"(\d+)", r"[\1]") == "[12]"


def test_replace_all_named():
    assert replace_all("ab 12", r"(?P<w>[a-z]+)", r"<\g<w>>") == "<ab> 12"


def test_replace_all_ignore_case():
    assert replace_all("Cat cat", "cat", "dog", re.I) == "dog dog"


def test_replace_in_files():
    assert replace_in_files({"a": "v1", "b": "x"}, r"v(\d)", r"V\1") == {
        "files": {"a": "V1", "b": "x"},
        "changed": 1,
        "matches": 1,
    }


def test_preview():
    assert preview("a\nb", "a\nB") == "  a\n- b\n+ B"


def test_template():
    assert template("w") == r"[\g<w>]"
    assert template() == "[$1]"


def test_replace_multiline():
    assert replace_multiline("a\nb", r"a\nb", "AB") == "AB"
