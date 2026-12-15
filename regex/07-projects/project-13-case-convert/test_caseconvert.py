"""تست‌های پروژهٔ ۱۳: تبدیل نام‌گذاری."""

import pytest

from caseconvert import convert, split_words, to_camel, to_constant, to_kebab, to_pascal, to_snake


def test_split_camel():
    assert split_words("userName") == ["user", "name"]


def test_split_acronym():
    assert split_words("HTTPServer") == ["http", "server"]


def test_split_trailing_upper():
    assert split_words("userID") == ["user", "id"]


def test_split_middle_acronym():
    assert split_words("getHTTPResponseCode") == ["get", "http", "response", "code"]


def test_separators():
    assert split_words("parse_html5_document") == ["parse", "html5", "document"]
    assert split_words("background-color") == ["background", "color"]
    assert split_words("some.value") == ["some", "value"]


def test_constant_words():
    assert split_words("API_KEY") == ["api", "key"]


def test_mixed_spaces():
    assert split_words("  my  mixed-Name ") == ["my", "mixed", "name"]


def test_empty():
    assert split_words("") == []
    assert to_camel("") == ""


def test_camel():
    assert to_camel("user_name") == "userName"
    assert to_camel("HTTPServer") == "httpServer"


def test_pascal():
    assert to_pascal("user_name") == "UserName"
    assert to_pascal("getHTTPResponseCode") == "GetHttpResponseCode"


def test_snake():
    assert to_snake("userName") == "user_name"
    assert to_snake("getHTTPResponseCode") == "get_http_response_code"


def test_kebab():
    assert to_kebab("backgroundColor") == "background-color"


def test_constant():
    assert to_constant("maxRetryCount") == "MAX_RETRY_COUNT"


def test_convert_style_name():
    assert convert("getHTTPResponseCode", "snake") == "get_http_response_code"
    assert convert("getHTTPResponseCode", "KEBAB") == "get-http-response-code"


def test_unknown_style():
    with pytest.raises(ValueError, match="unknown style: title"):
        convert("x", "title")


def test_single_word():
    assert to_snake("name") == "name"
    assert to_pascal("name") == "Name"
    assert to_constant("name") == "NAME"


def test_numbers_stay():
    assert to_snake("parseHTML5Document") == "parse_html5_document"
    assert to_camel("v2_api") == "v2Api"


def test_round_trip():
    original = "maxRetryCount"
    assert to_camel(to_snake(original)) == original
