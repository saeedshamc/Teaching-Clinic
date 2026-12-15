"""تست‌های پروژهٔ ۱۵: پاک‌سازی ANSI."""

from ansiclean import has_ansi, pad_end_visible, strip_ansi, visible_width


def test_simple_color():
    assert strip_ansi("\x1b[31mred\x1b[0m") == "red"


def test_multi_part_code():
    assert strip_ansi("\x1b[1;32mok\x1b[0m") == "ok"


def test_plain_untouched():
    assert strip_ansi("plain text") == "plain text"


def test_cursor_moves():
    assert strip_ansi("\x1b[2K\x1b[1Gdone") == "done"


def test_osc_link():
    assert strip_ansi("\x1b]8;;https://example.com\x07click\x1b]8;;\x07") == "click"


def test_osc_title():
    assert strip_ansi("\x1b]0;my title\x07body") == "body"


def test_single_char_esc():
    assert strip_ansi("\x1bMreset") == "reset"


def test_has_ansi_all():
    assert has_ansi("\x1b[31mx") is True
    assert has_ansi("\x1b]0;t\x07x") is True
    assert has_ansi("\x1bMy") is True
    assert has_ansi("plain") is False


def test_has_ansi_repeat():
    assert has_ansi("\x1b[31mx") is True
    assert has_ansi("\x1b[31mx") is True
    assert has_ansi("plain") is False


def test_width_ignores_codes():
    assert visible_width("\x1b[31mabc\x1b[0m") == 3


def test_width_persian():
    assert visible_width("\x1b[32mسلام\x1b[0m") == 4


def test_pad_to_width():
    assert pad_end_visible("\x1b[31mab\x1b[0m", 5) == "\x1b[31mab\x1b[0m   "


def test_no_pad_when_wide_enough():
    assert pad_end_visible("\x1b[31mabcdef\x1b[0m", 3) == "\x1b[31mabcdef\x1b[0m"


def test_empty():
    assert strip_ansi("") == ""
    assert visible_width("") == 0


def test_non_string():
    assert strip_ansi(123) == "123"


def test_incomplete_code_kept():
    assert strip_ansi("a\x1b[31") == "a\x1b[31"
