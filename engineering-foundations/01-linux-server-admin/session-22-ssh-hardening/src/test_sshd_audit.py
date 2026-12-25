import sys, os, textwrap
sys.path.insert(0, os.path.dirname(__file__))
from sshd_audit import audit

def test_hardened_config(tmp_path):
    p = tmp_path/'sshd_config'
    src = open(os.path.join(os.path.dirname(__file__), 'sshd_config_hardened')).read()
    p.write_text(src)
    res = audit(str(p))
    fails = [n for n, ok, v in res if not ok]
    assert fails == [], f"failing checks: {fails}"

def test_default_config_warns(tmp_path):
    p = tmp_path/'sshd_config'
    p.write_text('Port 22\nPasswordAuthentication yes\nPermitRootLogin yes\n')
    res = audit(str(p))
    d = {n: ok for n, ok, v in res}
    assert d['PasswordAuthentication disabled'] is False
    assert d['PermitRootLogin not "yes"'] is False
