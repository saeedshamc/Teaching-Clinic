"""تست‌های پروژهٔ ۰۴."""

import pytest

from globstar import compile_rules, filter_paths, matches, translate


def one(pattern, path, is_dir=False):
    return matches(compile_rules([pattern]), path, is_dir)


def test_star_any_depth():
    assert one("*.log", "a.log") is True
    assert one("*.log", "x/y/a.log") is True
    assert one("*.log", "a.log.txt") is False


def test_star_does_not_cross_slash():
    assert one("src/*.js", "src/a.js") is True
    assert one("src/*.js", "src/x/a.js") is False


def test_double_star_crosses_slash():
    assert one("src/**/*.js", "src/a.js") is True
    assert one("src/**/*.js", "src/x/y/a.js") is True
    assert one("src/**/*.js", "a.js") is False
    assert one("a/**", "a/x/y") is True


def test_dir_only():
    assert one("build/", "build", True) is True
    assert one("build/", "build", False) is False
    assert one("build/", "a/build", True) is True


def test_leading_slash_anchors():
    assert one("/dist", "dist") is True
    assert one("/dist", "src/dist") is False
    assert one("src/dist", "src/dist") is True


def test_question_mark():
    assert one("file?.txt", "file1.txt") is True
    assert one("file?.txt", "file12.txt") is False
    assert one("file?.txt", "file/.txt") is False


def test_char_class():
    assert one("file[0-9].txt", "file7.txt") is True
    assert one("file[0-9].txt", "filex.txt") is False
    assert one("file[!0-9].txt", "filex.txt") is True
    assert one("file[!0-9].txt", "file7.txt") is False


def test_unclosed_class_raises():
    with pytest.raises(SyntaxError, match="unclosed class"):
        translate("a[b")


def test_negation_and_order():
    rules = compile_rules(["*.log", "!keep.log"])
    assert matches(rules, "a.log") is True
    assert matches(rules, "keep.log") is False

    reversed_rules = compile_rules(["!keep.log", "*.log"])
    assert matches(reversed_rules, "keep.log") is True


def test_comments_and_blank():
    rules = compile_rules(["# note", "", "   ", "*.tmp"])
    assert len(rules) == 1
    assert matches(rules, "a.tmp") is True


def test_dot_prefix():
    assert one("src/*.js", "./src/a.js") is True


def test_filter_paths():
    rules = compile_rules(["*.log", "!keep.log", "build/"])
    paths = ["a.log", "keep.log", "src/main.js", {"path": "build", "dir": True}]
    assert filter_paths(rules, paths) == ["keep.log", "src/main.js"]


def test_regex_special_chars_escaped():
    assert one("a.b", "a.b") is True
    assert one("a.b", "axb") is False
