import sys, os, textwrap, tempfile
sys.path.insert(0, os.path.dirname(__file__))
from validate_unit import validate

def write(tmp, content):
    p = os.path.join(tmp, 'x.service')
    open(p, 'w').write(textwrap.dedent(content))
    return p

def test_valid_unit(tmp_path):
    p = write(tmp_path, '''
        [Unit]
        Description=test
        [Service]
        Type=simple
        ExecStart=/bin/true
        [Install]
        WantedBy=multi-user.target
    ''')
    assert validate(p) == []

def test_missing_execstart(tmp_path):
    p = write(tmp_path, '''
        [Unit]
        Description=test
        [Service]
        Type=simple
        [Install]
        WantedBy=multi-user.target
    ''')
    errs = validate(p)
    assert any('ExecStart' in e for e in errs)

def test_missing_section(tmp_path):
    p = write(tmp_path, '''
        [Service]
        ExecStart=/bin/true
    ''')
    errs = validate(p)
    assert any('Unit' in e for e in errs)

def test_oneshot_restart_warn(tmp_path):
    p = write(tmp_path, '''
        [Unit]
        Description=t
        [Service]
        Type=oneshot
        ExecStart=/bin/true
        Restart=always
        [Install]
        WantedBy=multi-user.target
    ''')
    errs = validate(p)
    assert any('oneshot' in e for e in errs)
