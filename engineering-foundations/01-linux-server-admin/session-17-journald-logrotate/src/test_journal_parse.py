import sys, os
sys.path.insert(0, os.path.dirname(__file__))
from journal_parse import parse_line, parse_log

SAMPLE = """\
Dec 25 10:00:01 ef-vm ef-app[1234]: started
Dec 25 10:00:05 ef-vm ef-app[1234]: handling request id=42
Dec 25 10:00:06 ef-vm sshd[88]: Accepted publickey for alice
Dec 25 10:00:07 ef-vm kernel: CPU0: thermal event
"""

def test_parse_basic():
    e = parse_line("Dec 25 10:00:01 ef-vm ef-app[1234]: started")
    assert e.unit == 'ef-app'
    assert e.pid == 1234
    assert 'started' in e.message
    assert e.host == 'ef-vm'

def test_parse_without_pid():
    e = parse_line("Dec 25 10:00:06 ef-vm sshd: connection closed")
    assert e.pid is None
    assert e.unit == 'sshd'

def test_parse_log_multiple():
    entries = parse_log(SAMPLE)
    assert len(entries) == 4
    assert entries[2].unit == 'sshd'
    assert entries[3].unit == 'kernel'

def test_garbage_line():
    assert parse_line("this is not a syslog line at all!!!") is None
