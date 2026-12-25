import sys, os
sys.path.insert(0, os.path.dirname(__file__))
from permcheck import has_perm, symbolic_to_octal

def test_owner_read_600():
    assert has_perm("600", "owner", "r") is True
    assert has_perm("600", "group", "r") is False
    assert has_perm("600", "other", "r") is False

def test_group_r_640():
    # 640 = owner rw-, group r--, other ---
    assert has_perm("640", "group", "r") is True
    assert has_perm("640", "group", "w") is False
    assert has_perm("640", "group", "x") is False
    assert has_perm("640", "other", "r") is False

def test_755_exec():
    assert has_perm("755", "other", "x") is True
    assert has_perm("755", "owner", "w") is True

def test_symbolic():
    assert symbolic_to_octal("u+x", "600") == "700"
    assert symbolic_to_octal("o-r", "755") == "751"  # r-x minus r = --x
    assert symbolic_to_octal("a+r", "700") == "744"
    assert symbolic_to_octal("g=rw", "777") == "767"
