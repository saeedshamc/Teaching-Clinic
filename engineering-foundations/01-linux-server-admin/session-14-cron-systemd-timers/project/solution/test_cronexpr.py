import sys, os
from datetime import datetime
sys.path.insert(0, os.path.dirname(__file__))
from cronexpr import parse, matches, next_run

def test_every_minute():
    p = parse('* * * * *')
    assert matches(p, datetime(2026,1,1,0,0))

def test_specific_time():
    p = parse('30 14 * * *')   # 14:30 daily
    assert matches(p, datetime(2026,1,1,14,30))
    assert not matches(p, datetime(2026,1,1,14,31))

def test_weekday_names():
    p = parse('0 9 * * mon-fri')
    assert matches(p, datetime(2026,1,5,9,0))    # Monday
    assert not matches(p, datetime(2026,1,4,9,0)) # Sunday

def test_step_values():
    p = parse('*/15 * * * *')
    assert matches(p, datetime(2026,1,1,0,0))
    assert matches(p, datetime(2026,1,1,0,45))
    assert not matches(p, datetime(2026,1,1,0,20))

def test_month_names():
    p = parse('0 0 1 jan *')
    assert matches(p, datetime(2026,1,1,0,0))
    assert not matches(p, datetime(2026,2,1,0,0))

def test_next_run():
    nxt = next_run('30 14 * * *', after=datetime(2026,1,1,0,0))
    assert nxt == datetime(2026,1,1,14,30)

def test_bad_expr():
    import pytest
    with pytest.raises(ValueError):
        parse('* * * *')      # 4 fields
    with pytest.raises(ValueError):
        parse('61 * * * *')   # minute out of range
