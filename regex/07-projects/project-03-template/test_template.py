"""تست‌های پروژهٔ ۰۳."""

import pytest

from template import render

DATA = {
    "name": "sara",
    "user": {"city": "tehran", "tags": ["a"]},
    "admin": True,
    "note": "  hi  ",
    "html": '<b>&"</b>',
    "zero": 0,
}


def test_simple_variable():
    assert render("سلام {{name}}", DATA) == "سلام sara"
    assert render("{{name}}{{name}}", DATA) == "sarasara"


def test_spaces_inside_braces():
    assert render("{{ name }}", DATA) == "sara"
    assert render("{{name | upper }}", DATA) == "SARA"


def test_dotted_path():
    assert render("{{user.city}}", DATA) == "tehran"


def test_filters():
    assert render("{{name|upper}}", DATA) == "SARA"
    assert render("{{name|upper|lower}}", DATA) == "sara"
    assert render("{{note|trim|len}}", DATA) == "2"
    assert render("{{html|esc}}", DATA) == "&lt;b&gt;&amp;&quot;&lt;/b&gt;"


def test_if_true_and_false():
    assert render("{{#if admin}}yes{{/if}}", DATA) == "yes"
    assert render("{{#if missing}}yes{{/if}}", DATA) == ""


def test_if_else():
    assert render("{{#if admin}}yes{{else}}no{{/if}}", DATA) == "yes"
    assert render("{{#if zero}}yes{{else}}no{{/if}}", DATA) == "no"


def test_nested_if():
    tpl = "{{#if admin}}{{#if user}}inner{{else}}outer{{/if}}{{/if}}"
    assert render(tpl, DATA) == "inner"
    assert render(tpl, {"admin": True, "user": False}) == "outer"
    assert render(tpl, {"admin": False, "user": True}) == ""


def test_comment_removed():
    assert render("a{{! note }}b", DATA) == "ab"
    assert render("a{{! {{name}} }}b", DATA) == "ab"


def test_unclosed_comment_raises():
    with pytest.raises(SyntaxError, match="unclosed comment"):
        render("a{{! note", DATA)


def test_missing_variable_raises():
    with pytest.raises(NameError, match="missing-variable: nope"):
        render("{{nope}}", DATA)
    with pytest.raises(NameError, match="missing-variable"):
        render("{{user.zip}}", DATA)


def test_unknown_filter_raises():
    with pytest.raises(SyntaxError, match="unknown filter: bogus"):
        render("{{name|bogus}}", DATA)


def test_unclosed_block_raises():
    with pytest.raises(SyntaxError, match="unclosed if block"):
        render("{{#if admin}}x", DATA)


def test_plain_text_untouched():
    assert render("a { b } c", DATA) == "a { b } c"
    assert render("", DATA) == ""


def test_several_blocks():
    assert render("{{#if admin}}1{{/if}}{{#if admin}}2{{/if}}", DATA) == "12"
