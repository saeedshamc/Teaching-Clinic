"""پروژهٔ ۱۵: پاک‌سازی رنگ و کد ترمینال (ANSI)."""

import re

CSI = re.compile(r"\x1b\[[0-?]*[ -/]*[@-~]")
OSC = re.compile(r"\x1b\][^\x07\x1b]*(?:\x07|\x1b\\)")
ESC = re.compile(r"\x1b[@-Z\\-_]")


def strip_ansi(text):
    value = OSC.sub("", str(text))
    value = CSI.sub("", value)
    return ESC.sub("", value)


def has_ansi(text):
    value = str(text)
    return bool(OSC.search(value) or CSI.search(value) or ESC.search(value))


def visible_width(text):
    return len(strip_ansi(text))


def pad_end_visible(text, width):
    gap = width - visible_width(text)
    return text + (" " * gap) if gap > 0 else text


if __name__ == "__main__":
    colored = "\x1b[1;31merror\x1b[0m: bad \x1b[33mvalue\x1b[0m"
    link = "\x1b]8;;https://example.com\x07click\x1b]8;;\x07 here"
    plain = "no colors here"

    print(f"raw      \u2192 {colored!r}")
    print(f"clean    \u2192 {strip_ansi(colored)!r}")
    print(f"link     \u2192 {strip_ansi(link)!r}")
    print(f"width    \u2192 {visible_width(colored)}")
    print(f"hasAnsi  \u2192 {has_ansi(colored)} / {has_ansi(plain)}")
    print(f"pad      \u2192 {pad_end_visible(colored, 20)!r}")
