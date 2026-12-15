"""تست‌های پروژهٔ ۱۸: لاگ امن."""

from masklog import count_masked, mask_log


def test_password_unquoted():
    assert mask_log("user=ali password=s3cr3t ok") == "user=ali password=*** ok"


def test_key_colon_space():
    assert mask_log("token: abc.def user=bob") == "token: *** user=bob"


def test_json_key():
    assert mask_log('{"password":"p@ss","user":"ali"}') == '{"password":"***","user":"ali"}'


def test_api_key_underscore():
    assert mask_log("api_key=K-123&page=2") == "api_key=***&page=2"


def test_apikey_no_underscore():
    assert mask_log("apikey: zzz") == "apikey: ***"


def test_single_quotes():
    assert mask_log("session='xyz789'; user=carol") == "session='***'; user=carol"


def test_authorization_bearer():
    assert mask_log("Authorization: Bearer eyJhbGci.payload.sig") == "Authorization: ***"


def test_bearer_standalone():
    assert mask_log("call Bearer abc123 now") == "call Bearer *** now"


def test_basic_hidden():
    assert mask_log("Basic dXNlcjpwYXNz") == "Basic ***"


def test_case_insensitive():
    assert mask_log("PASSWORD=abc") == "PASSWORD=***"
    assert mask_log("Token=abc") == "Token=***"


def test_non_sensitive_untouched():
    assert mask_log("user=ali level=info count=3") == "user=ali level=info count=3"


def test_delimiters_stop_value():
    assert mask_log("password=abc,user=ali;token=xyz") == "password=***,user=ali;token=***"


def test_multiple_keys_in_line():
    assert mask_log("user=ali password=1 token=2") == "user=ali password=*** token=***"


def test_count_masked():
    assert count_masked("user=ali password=1 token=2") == 2
    assert count_masked("nothing here") == 0


def test_empty_and_non_string():
    assert mask_log("") == ""
    assert mask_log(12345) == "12345"


def test_key_must_be_word():
    assert mask_log("mytoken=abc passwordless=yes") == "mytoken=abc passwordless=yes"
