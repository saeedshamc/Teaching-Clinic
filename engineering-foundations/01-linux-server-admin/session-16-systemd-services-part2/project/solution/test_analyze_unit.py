import sys, os, textwrap
sys.path.insert(0, os.path.dirname(__file__))
from analyze_unit import analyze

def test_hardened_scores_high(tmp_path):
    p = tmp_path/'h.service'
    p.write_text(textwrap.dedent('''
        [Unit]
        Description=x
        [Service]
        ExecStart=/bin/true
        NoNewPrivileges=true
        ProtectSystem=strict
        PrivateTmp=true
        SystemCallFilter=@system-service
        MemoryMax=512M
        [Install]
        WantedBy=multi-user.target
    '''))
    r = analyze(str(p))
    assert r['score'] >= 8
    assert 'NoNewPrivileges' in r['present']
    assert 'PrivateDevices' in r['missing']

def test_empty_unit_scores_zero(tmp_path):
    p = tmp_path/'e.service'
    p.write_text('[Service]\nExecStart=/bin/true\n')
    r = analyze(str(p))
    assert r['score'] == 0
    assert len(r['missing']) == len(r['present']) + len(r['missing'])
