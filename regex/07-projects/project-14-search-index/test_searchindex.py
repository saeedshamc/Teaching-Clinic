"""تست‌های پروژهٔ ۱۴: نمایهٔ جست‌وجو."""

from searchindex import build_index, search, tokenize

DOCS = [
    {"id": "d1", "text": "Regex is a powerful pattern language for text."},
    {"id": "d2", "text": "Python and JavaScript both support regex patterns."},
    {"id": "d3", "text": "A pattern language can match text fast."},
]


def test_tokenizer_punctuation():
    assert tokenize("Hello, world!") == ["hello", "world"]


def test_tokenizer_persian_and_digits():
    assert tokenize("متن ۱۲ sample_text") == ["متن", "۱۲", "sample_text"]


def test_tokenizer_no_words():
    assert tokenize("... !!!") == []


def test_index_positions():
    index = build_index(DOCS)
    assert index["postings"]["regex"] == {"d1": [0], "d2": [5]}


def test_index_repeated_word():
    index = build_index([{"id": "x", "text": "go go go"}])
    assert index["postings"]["go"]["x"] == [0, 1, 2]


def test_single_word():
    index = build_index(DOCS)
    assert search(index, "regex") == ["d1", "d2"]


def test_case_insensitive():
    index = build_index(DOCS)
    assert search(index, "REGEX") == ["d1", "d2"]


def test_and_query():
    index = build_index(DOCS)
    assert search(index, "regex python") == ["d2"]


def test_missing_word():
    index = build_index(DOCS)
    assert search(index, "regex cobol") == []


def test_negative_word():
    index = build_index(DOCS)
    assert search(index, "regex -python") == ["d1"]


def test_negative_only():
    index = build_index(DOCS)
    assert search(index, "-python") == ["d1", "d3"]


def test_exact_phrase():
    index = build_index(DOCS)
    assert search(index, '"pattern language"') == ["d1", "d3"]


def test_reversed_phrase_no_match():
    index = build_index(DOCS)
    assert search(index, '"language pattern"') == []


def test_phrase_with_word():
    index = build_index(DOCS)
    assert search(index, '"pattern language" fast') == ["d3"]


def test_negative_phrase():
    index = build_index(DOCS)
    assert search(index, 'regex -"pattern language"') == ["d2"]


def test_phrase_with_punctuation():
    index = build_index(DOCS)
    assert search(index, '"pattern language, fast"') == []
    assert search(index, '"language for"') == ["d1"]


def test_persian_search():
    index = build_index([{"id": "p1", "text": "سلام دنیا"}, {"id": "p2", "text": "دنیای قشنگ"}])
    assert search(index, "سلام") == ["p1"]
    assert search(index, "دنیا") == ["p1"]


def test_empty_query():
    index = build_index(DOCS)
    assert search(index, "") == ["d1", "d2", "d3"]


def test_order_kept():
    index = build_index([{"id": "b", "text": "same"}, {"id": "a", "text": "same"}])
    assert search(index, "same") == ["b", "a"]
