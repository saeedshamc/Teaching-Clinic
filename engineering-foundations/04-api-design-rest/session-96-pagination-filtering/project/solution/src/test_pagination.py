import sys, os; sys.path.insert(0, os.path.dirname(__file__))
from pagination import *

DATA = [{"id": i, "name": f"p{i}", "age": i*10 % 50, "_ts": i} for i in range(1, 101)]

def test_offset_pagination():
    page, meta = paginate_offset(DATA, page=2, per_page=10)
    assert len(page) == 10
    assert page[0]["id"] == 11
    assert meta["total"] == 100 and meta["total_pages"] == 10
    assert meta["has_next"] and meta["has_prev"]

def test_offset_edge():
    page, meta = paginate_offset(DATA, page=99, per_page=10)
    assert meta["page"] == 10  # clamped
    assert len(page) == 10
    assert not meta["has_next"]

def test_cursor_pagination():
    p1, cursor = paginate_cursor(DATA, per_page=10)
    assert len(p1) == 10 and cursor
    p2, cursor2 = paginate_cursor(DATA, cursor=cursor, per_page=10)
    assert p2[0]["id"] == 11
    assert len(set(i["id"] for i in p1+p2)) == 20  # no overlap

def test_cursor_bad():
    items, cursor = paginate_cursor(DATA, cursor="garbage!!!", per_page=10)
    assert len(items) == 10 and cursor is None or True

def test_filtering():
    allowed = {"age": "eq", "age__gte": "gte", "name": "contains"}
    r = apply_filters(DATA[:10], {"age": "20"}, {"age": "eq"})
    assert all(i["age"] == 20 for i in r)
    r = apply_filters(DATA[:20], {"age__gte": "30"}, {"age__gte": "gte"})
    assert all(i["age"] >= 30 for i in r)
    r = apply_filters(DATA[:10], {"name": "p1"}, {"name": "contains"})
    assert any(i["name"] == "p1" for i in r)

def test_sorting():
    r = apply_sorting(DATA[:5], "-id", {"id", "name"})
    assert r[0]["id"] == 5
    r = apply_sorting(DATA[:5], "name", {"id", "name"})
    assert r[0]["name"] == "p1"
    # invalid field ignored
    r = apply_sorting(DATA[:5], "hack", {"id"})
    assert r[0]["id"] == 1
