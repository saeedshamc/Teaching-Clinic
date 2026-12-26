import sys, os
sys.path.insert(0, os.path.dirname(__file__))
from gitlab_lint import validate
import tempfile

def w(c):
    f=tempfile.NamedTemporaryFile('w',suffix='.yml',delete=False); f.write(c); f.close(); return f.name

def test_include_ok():
    p=w('include:\n  - local: "/x.yml"\nstages: [a]\nj:\n  stage: a\n  script: [x]\n')
    assert validate(p)==[]
