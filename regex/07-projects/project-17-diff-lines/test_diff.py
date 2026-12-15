"""تست‌های پروژهٔ ۱۷: مقایسهٔ خط‌به‌خط."""

from diff import diff_ops, split_lines, unified


def test_split_lines_trailing_newline():
    assert split_lines("a\nb\n") == ["a", "b"]
    assert split_lines("a\nb") == ["a", "b"]


def test_split_lines_crlf():
    assert split_lines("a\r\nb") == ["a", "b"]


def test_split_lines_empty():
    assert split_lines("") == []


def test_equal_text_no_changes():
    ops = diff_ops("a\nb", "a\nb")
    assert all(op["type"] == "equal" for op in ops)
    assert unified("a\nb", "a\nb") == ""


def test_change_one_line():
    ops = diff_ops("a\nb\nc", "a\nB\nc")
    assert [op["type"] for op in ops] == ["equal", "del", "add", "equal"]


def test_delete_line():
    ops = diff_ops("a\nb\nc", "a\nc")
    assert ops == [
        {"type": "equal", "line": "a", "aLine": 1, "bLine": 1},
        {"type": "del", "line": "b", "aLine": 2, "bLine": None},
        {"type": "equal", "line": "c", "aLine": 3, "bLine": 2},
    ]


def test_add_line():
    ops = diff_ops("a\nc", "a\nb\nc")
    assert [op["type"] for op in ops] == ["equal", "add", "equal"]


def test_unified_header_and_marks():
    out = unified("a\nb\nc", "a\nB\nc", context=1)
    assert out.startswith("--- a\n+++ b\n")
    assert "@@ -1,3 +1,3 @@" in out
    assert "\n a\n-b\n+B\n c" in out


def test_unified_no_context():
    out = unified("a\nb\nc", "a\nB\nc", context=0)
    assert "@@ -2 +2 @@" in out
    assert "\n a" not in out


def test_unified_two_far_changes():
    before = "\n".join(["1", "2", "3", "4", "5", "6", "7", "8"])
    after = "\n".join(["1", "x", "3", "4", "5", "6", "7", "y"])
    out = unified(before, after, context=1)
    headers = [line for line in out.split("\n") if line.startswith("@@")]
    assert len(headers) == 2


def test_unified_two_near_changes_one_hunk():
    before = "\n".join(["1", "2", "3", "4"])
    after = "\n".join(["1", "x", "y", "4"])
    out = unified(before, after, context=1)
    headers = [line for line in out.split("\n") if line.startswith("@@")]
    assert len(headers) == 1


def test_unified_file_names():
    out = unified("a", "b", from_name="old.txt", to_name="new.txt")
    assert out.startswith("--- old.txt\n+++ new.txt\n")


def test_unified_new_file():
    out = unified("", "a\nb")
    assert "@@ -1,0 +1,2 @@" in out
    assert "+a\n+b" in out


def test_unified_emptied_file():
    out = unified("a\nb", "")
    assert "@@ -1,2 +1,0 @@" in out
    assert "-a\n-b" in out


def test_unified_multi_line_change_counts():
    out = unified("a\nb\nc\nd\ne", "a\nb\nc\nd\ne\nf", context=2)
    assert "@@ -4,2 +4,3 @@" in out
    assert "\n+f" in out


def test_unified_large_context():
    out = unified("a\nb\nc", "a\nB\nc", context=10)
    assert "@@ -1,3 +1,3 @@" in out
    assert " a\n-b\n+B\n c" in out


def test_unified_no_null_text():
    out = unified("a", "b")
    assert "null" not in out
