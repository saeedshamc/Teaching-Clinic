"""تست پاسخ‌های جلسهٔ ۵۹."""

from solutions import analyze, excerpt, pipeline, redact_emails, redact_urls, top_words


def test_pipeline():
    assert pipeline("<b>يك</b>  متن") == "یک متن"


def test_pipeline_custom():
    assert pipeline("a  b", [("squash", lambda value: " ".join(value.split()))]) == "a b"


def test_top_words():
    assert top_words("متن متن دیگر", 1) == [{"word": "متن", "count": 2}]


def test_redact():
    assert redact_emails("a@b.co و c@d.org") == "[ایمیل] و [ایمیل]"
    assert redact_urls("به https://a.com/x برو") == "به [نشانی] برو"


def test_excerpt():
    assert excerpt("  سلام   دنیا ", 20) == "سلام دنیا"
    assert excerpt("abcdefghij", 5) == "abcde…"


def test_analyze():
    result = analyze("<p>سلام a@b.co</p>")
    assert result["entities"]["emails"][0] == "a@b.co"
    assert "[ایمیل]" in result["safe"]
    assert isinstance(result["stats"]["words"], int)
