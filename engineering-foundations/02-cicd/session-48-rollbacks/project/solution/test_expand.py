import sys, os
sys.path.insert(0, os.path.dirname(__file__))
from expand_contract import run, STEPS

def test_five_steps():
    log, state = run()
    assert len(log) == 5
    assert state == {'email_new': 'a@b.c'}

def test_order():
    names = [s[0] for s in STEPS]
    assert names == ['expand','deploy','backfill','switch','contract']
