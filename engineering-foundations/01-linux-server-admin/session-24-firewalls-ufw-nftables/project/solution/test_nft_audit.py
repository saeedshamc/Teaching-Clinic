import sys, os
sys.path.insert(0, os.path.dirname(__file__))
from nft_audit import audit

def test_sample_config():
    p = os.path.join(os.path.dirname(__file__), 'nftables.conf')
    res = audit(p)
    fails = [n for n, ok in res if not ok]
    assert fails == [], f"failing: {fails}"

def test_empty_config_warns(tmp_path):
    p = tmp_path/'empty.conf'
    p.write_text('table inet filter {\n}\n')
    res = audit(str(p))
    d = dict(res)
    assert d['input policy drop'] is False
