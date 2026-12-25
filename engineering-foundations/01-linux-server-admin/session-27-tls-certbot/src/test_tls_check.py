import sys, os
sys.path.insert(0, os.path.dirname(__file__))
from tls_check import audit

def test_sample_config():
    p = os.path.join(os.path.dirname(__file__), 'nginx-tls.conf')
    res = audit(p)
    fails = [n for n, ok in res if not ok]
    assert fails == [], f"failing: {fails}"

def test_weak_config_warns(tmp_path):
    p = tmp_path/'weak.conf'
    p.write_text('''
server {
    listen 443 ssl;
    ssl_protocols TLSv1 TLSv1.1 TLSv1.2;
    ssl_ciphers HIGH:!aNULL:!MD5;
}
''')
    res = audit(str(p))
    d = dict(res)
    assert d['TLSv1.0/1.1 disabled'] is False
