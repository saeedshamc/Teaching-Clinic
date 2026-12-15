"""تست‌های پروژهٔ ۰۷: پنهان‌سازی دادهٔ شخصی."""

from redact import audit, redact


def test_email():
    assert redact("mail ali.reza@gmail.com now") == "mail [EMAIL] now"


def test_email_subdomain():
    assert redact("a@mail.corp.example") == "[EMAIL]"


def test_no_email():
    assert redact("no at sign here") == "no at sign here"
    assert redact("bad@ host") == "bad@ host"


def test_phone_local():
    assert redact("call 09121234567 now") == "call [PHONE] now"


def test_phone_country_code():
    assert redact("call +989121234567 now") == "call [PHONE] now"


def test_longer_number_not_phone():
    assert redact("code 99121234567") == "code 99121234567"


def test_card_dashed():
    assert redact("card 6037-9911-2345-6789 paid") == "card [CARD] paid"


def test_card_spaced():
    assert redact("card 6037 9911 2345 6789 paid") == "card [CARD] paid"


def test_card_plain():
    assert redact("card 6037991123456789 paid") == "card [CARD] paid"


def test_longer_number_not_card():
    assert redact("order 12345678901234567890") == "order 12345678901234567890"


def test_multiple_items():
    assert redact("a@b.co 09121234567 6037-9911-2345-6789") == "[EMAIL] [PHONE] [CARD]"


def test_custom_placeholder():
    assert redact("a@b.co", placeholder="***") == "***"


def test_audit_counts():
    result = audit("a@b.co c@d.co 09121234567 6037-9911-2345-6789")
    assert result["counts"] == {"email": 2, "phone": 1, "card": 1}
    assert result["found"]["email"] == ["a@b.co", "c@d.co"]


def test_audit_clean():
    result = audit("nothing sensitive")
    assert result["counts"] == {"email": 0, "phone": 0, "card": 0}


def test_non_string_input():
    assert redact(12345) == "12345"
