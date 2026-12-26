import sys, os, json, tempfile
sys.path.insert(0, os.path.dirname(__file__))
from coverage_gate import check

def w(pct):
    f=tempfile.NamedTemporaryFile('w',suffix='.json',delete=False)
    json.dump({'total':{'lines':{'pct':pct}}}, f); f.close(); return f.name

def test_pass():
    assert check(w(85), 80) is True
def test_fail():
    assert check(w(70), 80) is False
def test_boundary():
    assert check(w(80), 80) is True
