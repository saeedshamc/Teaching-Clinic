import sys, os
sys.path.insert(0, os.path.dirname(__file__))
from deploy_strategies import Server, rolling, blue_green, canary

def test_rolling_success():
    r = rolling(Server(), 'v2', batch=2)
    assert r['rolled_back'] is False
    assert r['final']['instances'] == ['v2']*4

def test_rolling_unhealthy_rollback():
    s = Server(); s.healthy = {'v1'}  # v2 unhealthy
    r = rolling(s, 'v2', batch=4)
    assert r['rolled_back'] is True
    assert s.instances == ['v1']*4

def test_blue_green():
    s = Server()
    r = blue_green(s, 'v2')
    assert s.traffic == {'v2': 100}

def test_canary_gradual():
    s = Server()
    r = canary(s, 'v2', steps_pct=(10,50,100))
    assert r['rolled_back'] is False
    assert [l['pct'] for l in r['logs']] == [10,50,100]

def test_canary_rollback():
    s = Server(); s.healthy = {'v1'}
    r = canary(s, 'v2', steps_pct=(5,))
    assert r['rolled_back'] is True
    assert s.traffic == {'v1': 100}
