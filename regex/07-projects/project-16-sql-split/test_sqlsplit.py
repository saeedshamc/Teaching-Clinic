"""تست‌های پروژهٔ ۱۶: جدا کردن SQL."""

from sqlsplit import split_sql


def test_two_statements():
    assert split_sql("SELECT 1; SELECT 2;") == ["SELECT 1", "SELECT 2"]


def test_last_without_semicolon():
    assert split_sql("SELECT 1; SELECT 2") == ["SELECT 1", "SELECT 2"]


def test_semicolon_in_string():
    assert split_sql("SELECT 'a;b'; SELECT 2") == ["SELECT 'a;b'", "SELECT 2"]


def test_doubled_quote_in_string():
    assert split_sql("SELECT 'it''s; ok'; SELECT 2") == ["SELECT 'it''s; ok'", "SELECT 2"]


def test_semicolon_in_quoted_identifier():
    assert split_sql('SELECT "a;b" FROM t; SELECT 2') == ['SELECT "a;b" FROM t', "SELECT 2"]


def test_line_comment():
    assert split_sql("-- a;b\nSELECT 1; SELECT 2") == ["-- a;b\nSELECT 1", "SELECT 2"]


def test_block_comment():
    assert split_sql("/* a;b */ SELECT 1; SELECT 2") == ["/* a;b */ SELECT 1", "SELECT 2"]


def test_dollar_plain():
    assert split_sql("SELECT $$a;b$$; SELECT 2") == ["SELECT $$a;b$$", "SELECT 2"]


def test_dollar_named():
    sql = "CREATE FUNCTION f() AS $fn$ BEGIN PERFORM 1; END; $fn$; SELECT 2"
    assert split_sql(sql) == ["CREATE FUNCTION f() AS $fn$ BEGIN PERFORM 1; END; $fn$", "SELECT 2"]


def test_dollar_other_tag_not_closing():
    assert split_sql("SELECT $a$x;y$a$; SELECT 2") == ["SELECT $a$x;y$a$", "SELECT 2"]


def test_empty_statements_skipped():
    assert split_sql(";;  ;\n; SELECT 1;; ") == ["SELECT 1"]


def test_empty_input():
    assert split_sql("") == []
    assert split_sql("   \n-- only comment") == ["-- only comment"]


def test_trim_statements():
    assert split_sql("  SELECT 1  ;\n  SELECT 2  ") == ["SELECT 1", "SELECT 2"]


def test_dollar_without_closing():
    assert split_sql("SELECT $x$ a; b") == ["SELECT $x$ a", "b"]


def test_dollar_in_column_name():
    assert split_sql("SELECT a$b FROM t; SELECT 2") == ["SELECT a$b FROM t", "SELECT 2"]


def test_multiline_statements():
    sql = "BEGIN;\nUPDATE t SET a = 1;\nCOMMIT;"
    assert split_sql(sql) == ["BEGIN", "UPDATE t SET a = 1", "COMMIT"]
