import sys, os, textwrap
sys.path.insert(0, os.path.dirname(__file__))
from validate_workflow import validate
import tempfile

def wf(body):
    f = tempfile.NamedTemporaryFile('w', suffix='.yml', delete=False)
    f.write(body); f.close(); return f.name

def test_valid():
    p = wf('name: x\non: [push]\njobs:\n  t:\n    runs-on: ubuntu-latest\n    steps:\n      - run: echo hi\n')
    assert validate(p) == []

def test_missing_on():
    p = wf('name: x\njobs:\n  t:\n    runs-on: u\n    steps:\n      - run: x\n')
    assert any('on' in e for e in validate(p))

def test_step_without_uses_or_run():
    p = wf('on: [push]\njobs:\n  t:\n    runs-on: u\n    steps:\n      - name: empty\n')
    assert any('uses nor run' in e for e in validate(p))

def test_missing_runs_on():
    p = wf('on: [push]\njobs:\n  t:\n    steps:\n      - run: x\n')
    assert any('runs-on' in e for e in validate(p))
