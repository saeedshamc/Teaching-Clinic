"""تست‌های پروژهٔ ۱۰: بازنویسی نشانی."""

import pytest

from urlrewrite import normalize_path, normalize_percent, rewrite_url


def test_scheme_and_host_lower():
    assert rewrite_url("HTTPS://Example.COM/Path") == "https://example.com/Path"


def test_default_port_removed():
    assert rewrite_url("https://example.com:443/a") == "https://example.com/a"
    assert rewrite_url("http://example.com:80/a") == "http://example.com/a"


def test_other_port_kept():
    assert rewrite_url("https://example.com:8443/a") == "https://example.com:8443/a"
    assert rewrite_url("http://example.com:443/a") == "http://example.com:443/a"


def test_trailing_dot_host_removed():
    assert rewrite_url("https://example.com./a") == "https://example.com/a"


def test_duplicate_slash_and_dot():
    assert normalize_path("/a//b/./c/") == "/a/b/c"


def test_dotdot_segments():
    assert normalize_path("/a/b/../c") == "/a/c"
    assert normalize_path("/../x") == "/x"


def test_root_slash():
    assert rewrite_url("https://example.com") == "https://example.com/"
    assert rewrite_url("https://example.com/") == "https://example.com/"


def test_trailing_slash_removed():
    assert rewrite_url("https://example.com/a/b/") == "https://example.com/a/b"


def test_tracking_removed():
    assert (
        rewrite_url("https://example.com/?utm_source=x&b=2&fbclid=9&a=1")
        == "https://example.com/?a=1&b=2"
    )


def test_query_sorted():
    assert rewrite_url("https://example.com/?z=1&a=2&a=1") == "https://example.com/?a=1&a=2&z=1"


def test_empty_query_dropped():
    assert rewrite_url("https://example.com/a?utm_medium=email&gclid=x") == "https://example.com/a"


def test_flag_param_kept():
    assert rewrite_url("https://example.com/?flag&b=1") == "https://example.com/?b=1&flag"


def test_options_off():
    assert (
        rewrite_url("https://example.com/?utm_source=x&b=2&a=1", strip_tracking=False, sort_query=False)
        == "https://example.com/?utm_source=x&b=2&a=1"
    )


def test_unreserved_decoded():
    assert normalize_percent("/Path/%7Euser") == "/Path/~user"


def test_non_unreserved_uppercased():
    assert normalize_percent("a%20b%2f") == "a%20b%2F"


def test_persian_percent_untouched():
    assert rewrite_url("https://example.com/?tag=%d8%a7") == "https://example.com/?tag=%D8%A7"


def test_encoded_dotdot_decoded_first():
    assert rewrite_url("https://example.com/a/%2e%2e/b") == "https://example.com/b"


def test_fragment():
    assert rewrite_url("https://example.com/a#top") == "https://example.com/a#top"
    assert rewrite_url("https://example.com/a#") == "https://example.com/a"


def test_trim_spaces():
    assert rewrite_url("  https://example.com/a  ") == "https://example.com/a"


def test_bad_url():
    with pytest.raises(SyntaxError, match="bad url"):
        rewrite_url("not a url")
    with pytest.raises(SyntaxError, match="bad url"):
        rewrite_url("example.com/a")
