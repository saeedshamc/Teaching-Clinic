"""تست‌های پروژهٔ ۰۹: ترمیم CSV."""

from csvfix import fix_csv, format_field, parse_record


def test_clean_csv_untouched():
    result = fix_csv("id,name\n1,Ali\n2,Reza")
    assert result["csv"] == "id,name\n1,Ali\n2,Reza"
    assert result["fixes"] == []


def test_crlf_to_lf():
    result = fix_csv("a,b\r\n1,2\r\n")
    assert result["csv"] == "a,b\n1,2"
    assert result["fixes"] == []


def test_quoted_comma():
    result = fix_csv('1,"Reza, Jr",Tehran')
    assert result["rows"] == [["1", "Reza, Jr", "Tehran"]]
    assert result["fixes"] == []


def test_doubled_quote():
    result = fix_csv('1,"say ""hi""",Tabriz')
    assert result["rows"] == [["1", 'say "hi"', "Tabriz"]]
    assert result["fixes"] == []


def test_unclosed_quote_joins_lines():
    result = fix_csv('1,"line one\nline two",x')
    assert result["rows"] == [["1", "line one\nline two", "x"]]
    assert len(result["fixes"]) == 1
    assert "unclosed quote joined with next line" in result["fixes"][0]


def test_unclosed_quote_at_end():
    result = fix_csv('1,"open')
    assert result["rows"] == [["1", "open"]]
    assert "unclosed quote at end of input" in "\n".join(result["fixes"])


def test_stray_quote_in_field():
    result = fix_csv('4,"say "hi" now",Tabriz')
    assert result["rows"] == [["4", 'say "hi" now', "Tabriz"]]
    assert "stray quote inside quoted field" in "\n".join(result["fixes"])
    assert result["csv"] == '4,"say ""hi"" now",Tabriz'


def test_text_after_closing_quote():
    result = fix_csv('5,"extra text" here,Kish')
    assert result["rows"] == [["5", "extra text here", "Kish"]]
    assert "text after closing quote" in "\n".join(result["fixes"])


def test_trim_spaces():
    result = fix_csv("1, Ali , Tehran")
    assert result["rows"] == [["1", "Ali", "Tehran"]]
    assert len(result["fixes"]) == 2


def test_pad_short_rows():
    result = fix_csv("1,Ali\n2,Reza,Kish", columns=3)
    assert result["rows"] == [["1", "Ali", ""], ["2", "Reza", "Kish"]]
    assert "padded 1 missing fields" in "\n".join(result["fixes"])
    assert result["csv"] == "1,Ali,\n2,Reza,Kish"


def test_merge_extra_fields():
    result = fix_csv("1,Ali,Tehran,extra", columns=3)
    assert result["rows"] == [["1", "Ali", "Tehran,extra"]]
    assert "merged 2 extra fields" in "\n".join(result["fixes"])
    assert result["csv"] == '1,Ali,"Tehran,extra"'


def test_format_field():
    assert format_field("a,b") == '"a,b"'
    assert format_field('say "hi"') == '"say ""hi"""'
    assert format_field(" lead") == '" lead"'
    assert format_field("plain") == "plain"


def test_blank_line_skipped():
    result = fix_csv("a,b\n\n1,2")
    assert result["rows"] == [["a", "b"], ["1", "2"]]


def test_empty_input():
    result = fix_csv("")
    assert result["rows"] == []
    assert result["csv"] == ""


def test_parse_record_line_number():
    fixes = []
    row = parse_record('1,"a "b" c",z', 7, fixes)
    assert row == ["1", 'a "b" c', "z"]
    assert fixes[0].startswith("line 7:")


def test_round_trip_is_stable():
    once = fix_csv('1,"a,b"\n2,"c ""d""",e', columns=3)
    twice = fix_csv(once["csv"], columns=3)
    assert twice["csv"] == once["csv"]
    assert twice["fixes"] == []
