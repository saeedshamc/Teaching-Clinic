import sys, os, tempfile
sys.path.insert(0, os.path.dirname(__file__))
from gitlab_lint import validate

def w(c):
    f=tempfile.NamedTemporaryFile('w',suffix='.yml',delete=False); f.write(c); f.close(); return f.name

def test_valid():
    p=w('stages: [test]\ntest:\n  stage: test\n  script: [echo hi]\n')
    assert validate(p)==[]
def test_bad_stage():
    p=w('stages: [test]\nbuild:\n  stage: nope\n  script: [x]\n')
    assert any('nope' in e for e in validate(p))
def test_missing_script():
    p=w('stages: [test]\nt:\n  stage: test\n')
    assert any('script' in e for e in validate(p))
