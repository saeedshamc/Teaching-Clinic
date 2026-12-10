"""تست موتور جایگزینی جلسهٔ ۴۱."""

import re

from replace import (
    count_matches,
    preview,
    replace_all,
    replace_in_files,
    replace_multiline,
    template,
)


def test_replace_all_numbered():
    assert replace_all("a1b22", r"(\d+)", r"[\1]") == "a[1]b[22]"


def test_replace_all_named():
    assert replace_all("ab 12", r"(?P<w>[a-z]+)", r"<\g<w>>") == "<ab> 12"


def test_replace_all_ignore_case():
    assert replace_all("Cat cat", "cat", "dog", re.I) == "dog dog"


def test_replace_in_files():
    files = {"a.txt": "v1", "b.txt": "v2", "c.txt": "none"}
    result = replace_in_files(files, r"v(\d)", r"V\1")
    assert result["files"] == {"a.txt": "V1", "b.txt": "V2", "c.txt": "none"}
    assert result["changed"] == 2
    assert result["matches"] == 2


def test_preview():
    assert preview("a\nb", "a\nB") == "  a\n- b\n+ B"


def test_template():
    assert template("w") == r"[\g<w>]"
    assert template() == "[$1]"


def test_replace_multiline():
    assert replace_multiline("a\nb", r"a\nb", "AB") == "AB"
    assert replace_all("a\nb", r"a.b", "AB") == "a\nb"


def test_count_matches():
    assert count_matches("a1b22", r"\d") == 3
    assert count_matches("abc", r"\d") == 0
